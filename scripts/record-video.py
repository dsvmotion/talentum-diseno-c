"""Records a slow scroll through the live home page (desktop and phone) as webm, then mp4."""
import asyncio, sys, glob, os, shutil, subprocess
from playwright.async_api import async_playwright
BASE = sys.argv[1]; OUT = sys.argv[2]
async def run(b, vw, vh, mob, name, speed):
    d = f"/tmp/cwork/vid-{name}"; shutil.rmtree(d, ignore_errors=True)
    ctx = await b.new_context(viewport={"width": vw, "height": vh}, is_mobile=mob, has_touch=mob, record_video_dir=d, record_video_size={"width": vw, "height": vh})
    pg = await ctx.new_page()
    await pg.goto(BASE, wait_until="networkidle"); await pg.wait_for_timeout(2600)
    if not mob:
        await pg.mouse.move(vw * 0.7, vh * 0.5)
        for i in range(30):
            await pg.mouse.move(vw * (0.55 + 0.25 * (i / 30)), vh * (0.35 + 0.3 * ((i * 7 % 30) / 30)))
            await pg.wait_for_timeout(40)
    H = await pg.evaluate("document.documentElement.scrollHeight")
    y = 0
    while y < H - vh:
        y += speed
        await pg.evaluate(f"window.scrollTo(0,{y})")
        await pg.wait_for_timeout(16)
    await pg.wait_for_timeout(1200)
    await ctx.close()
    f = glob.glob(f"{d}/*.webm")[0]
    mp4 = f"{OUT}/scroll-{name}.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "26", "-an", mp4], check=True)
    print(mp4, os.path.getsize(mp4) // 1024, "KB")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--no-sandbox"])
        await run(b, 1440, 900, False, "escritorio-1440", 14)
        await run(b, 390, 844, True, "movil-390", 12)
        await b.close()
asyncio.run(main())
