"""Live check of the prototype: section screenshots at 1440, 820 and 390, console errors, menu, rail, routes, reduced motion."""
import asyncio, sys, json
from playwright.async_api import async_playwright
BASE = sys.argv[1].rstrip("/") + "/"
OUT = sys.argv[2].rstrip("/")
SIZES = [(1440, 900, False), (820, 1180, True), (390, 844, True)]
ROUTES = ["programas", "metodo", "equipo", "contacto"]

async def main():
    report = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--no-sandbox"])
        for vw, vh, mob in SIZES:
            ctx = await b.new_context(viewport={"width": vw, "height": vh}, is_mobile=mob, has_touch=mob, device_scale_factor=1)
            pg = await ctx.new_page()
            errs, bad = [], []
            pg.on("console", lambda m: errs.append(m.text) if m.type in ("error", "warning") else None)
            pg.on("pageerror", lambda e: errs.append("PAGEERROR " + str(e)))
            pg.on("response", lambda r: bad.append(f"{r.status} {r.url}") if r.status >= 400 and "/programas" not in r.url else None)
            await pg.goto(BASE, wait_until="networkidle")
            await pg.wait_for_timeout(2400)
            await pg.screenshot(path=f"{OUT}/home-{vw}-01-hero.png")
            top = await pg.evaluate("document.querySelector('#metodo').getBoundingClientRect().top+scrollY")
            sh = await pg.evaluate("document.querySelector('#metodo').offsetHeight")
            for k in range(4):
                await pg.evaluate(f"window.scrollTo(0,{int(top + (sh - vh) * (k / 3))})")
                await pg.wait_for_timeout(2200)
                await pg.screenshot(path=f"{OUT}/home-{vw}-02-metodo-paso{k+1}.png")
            for n, sel in enumerate(["#programas", "#clientes", "#estudio", "#cifras", "#equipo"], start=3):
                y = await pg.evaluate(f"document.querySelector('{sel}').getBoundingClientRect().top+scrollY")
                await pg.evaluate(f"window.scrollTo(0,{int(y) - 20})")
                await pg.wait_for_timeout(1900)
                await pg.screenshot(path=f"{OUT}/home-{vw}-{n+3:02d}-{sel[1:]}.png")
            await pg.evaluate("window.scrollTo(0,document.body.scrollHeight)")
            await pg.wait_for_timeout(1200)
            await pg.screenshot(path=f"{OUT}/home-{vw}-12-pie.png")
            # horizontal overflow
            ov = await pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            for r in ROUTES:
                await pg.goto(BASE + r, wait_until="networkidle")
                await pg.wait_for_timeout(1800)
                await pg.screenshot(path=f"{OUT}/{r}-{vw}.png")
                ov = max(ov, await pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
            report[vw] = {"console": errs, "http_errors": bad, "x_overflow_px": ov}
            await ctx.close()

        # interactions at 390: menu, rail, navigation with the transition
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        pg = await ctx.new_page(); errs = []
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(BASE, wait_until="networkidle"); await pg.wait_for_timeout(1500)
        await pg.click(".menu-btn"); await pg.wait_for_timeout(900)
        await pg.screenshot(path=f"{OUT}/movil-menu-390.png")
        await pg.click(".sheet li:nth-child(2) a"); await pg.wait_for_timeout(1800)
        report["menu_nav_url"] = pg.url
        report["menu_nav_h1"] = await pg.inner_text("h1")
        await pg.goto(BASE, wait_until="networkidle"); await pg.wait_for_timeout(800)
        y = await pg.evaluate("document.querySelector('#programas').getBoundingClientRect().top+scrollY")
        await pg.evaluate(f"window.scrollTo(0,{int(y)+80})"); await pg.wait_for_timeout(600)
        await pg.evaluate("document.querySelector('.programs__rail').scrollTo({left: 300})"); await pg.wait_for_timeout(900)
        await pg.screenshot(path=f"{OUT}/movil-carrusel-390.png")
        report["mobile_errors"] = errs
        await ctx.close()

        # desktop: click navigation with the wipe, deep link, selector hover
        ctx = await b.new_context(viewport={"width": 1440, "height": 900})
        pg = await ctx.new_page(); errs = []
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(BASE, wait_until="networkidle"); await pg.wait_for_timeout(1500)
        await pg.click(".site-nav a:has-text('Equipo')"); await pg.wait_for_timeout(450)
        await pg.screenshot(path=f"{OUT}/transicion-cortinilla-1440.png")
        await pg.wait_for_timeout(1500)
        report["nav_url"] = pg.url; report["nav_h1"] = await pg.inner_text("h1")
        await pg.goto(BASE, wait_until="networkidle")
        y = await pg.evaluate("document.querySelector('#programas').getBoundingClientRect().top+scrollY")
        await pg.evaluate(f"window.scrollTo(0,{int(y)-20})"); await pg.wait_for_timeout(900)
        await pg.hover(".programs__list button:nth-child(4)"); await pg.wait_for_timeout(700)
        await pg.screenshot(path=f"{OUT}/programas-selector-hover-1440.png")
        report["desktop_errors"] = errs
        await ctx.close()

        # reduced motion
        ctx = await b.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        pg = await ctx.new_page(); errs = []
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(BASE, wait_until="networkidle"); await pg.wait_for_timeout(1200)
        await pg.screenshot(path=f"{OUT}/reducido-hero-1440.png")
        top = await pg.evaluate("document.querySelector('#metodo').getBoundingClientRect().top+scrollY")
        sh = await pg.evaluate("document.querySelector('#metodo').offsetHeight")
        await pg.evaluate(f"window.scrollTo(0,{int(top + (sh - 900))})"); await pg.wait_for_timeout(900)
        await pg.screenshot(path=f"{OUT}/reducido-metodo-paso4-1440.png")
        y = await pg.evaluate("document.querySelector('#clientes').getBoundingClientRect().top+scrollY")
        await pg.evaluate(f"window.scrollTo(0,{int(y)-20})"); await pg.wait_for_timeout(700)
        await pg.screenshot(path=f"{OUT}/reducido-clientes-1440.png")
        report["reduced_errors"] = errs
        await ctx.close()
        await b.close()
    print(json.dumps(report, indent=1, ensure_ascii=False))
asyncio.run(main())
