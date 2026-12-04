import asyncio
from playwright.async_api import async_playwright
B="http://localhost:8765/"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome"); ctx=await b.new_context(viewport={"width":1100,"height":1000})
        await ctx.add_init_script(path="/home/claude/hubtest/mock.js"); pg=await ctx.new_page(); errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: asyncio.ensure_future(d.accept()))
        await pg.goto(B+"index.html"); await pg.evaluate("localStorage.clear(); localStorage.setItem('mockuser','T'); localStorage.setItem('hh.class','C2')")
        await pg.goto(B+"teacher.html"); await pg.wait_for_timeout(1200)
        await pg.click("#tabs [data-tab=topics]"); await pg.wait_for_timeout(800)
        for tid in ["b1-movies","b1-hometown","b1-freetalk"]:
            await pg.locator(f"input[data-id='{tid}']").evaluate("el=>{el.checked=true; el.dispatchEvent(new Event('change'))}"); await pg.wait_for_timeout(300)
        await pg.click("#tabs [data-tab=progress]"); await pg.wait_for_timeout(500); await pg.click("#tabs [data-tab=topics]"); await pg.wait_for_selector(".order-list")
        print("before:", [x.strip()[:25] for x in await pg.locator(".order-list .ord-t").all_inner_texts()])
        await pg.click(".order-list li >> nth=2 >> [data-dir='-1']"); await pg.wait_for_timeout(600)
        await pg.click(".order-list li >> nth=1 >> [data-dir='-1']"); await pg.wait_for_timeout(600)
        print("after:", [x.strip()[:25] for x in await pg.locator(".order-list .ord-t").all_inner_texts()])
        await pg.locator(".order-list").screenshot(path="/home/claude/order.png")
        await pg.evaluate("localStorage.setItem('mockuser','S1')")
        await pg.goto(B+"student.html"); await pg.wait_for_selector(".topic-card")
        print("student sees (latest first):", [x.strip()[:25] for x in await pg.locator(".topic-card h3").all_inner_texts()])
        await pg.goto(B+"student.html#/t/b1-freetalk"); await pg.wait_for_timeout(1500)
        print("freetalk page has:", (await pg.inner_text("main"))[:120].replace("\n"," | "))
        await pg.evaluate("localStorage.setItem('mockuser','T')"); await pg.goto(B+"teacher.html"); await pg.wait_for_timeout(1000)
        await pg.click("#tabs [data-tab=topics]"); await pg.wait_for_selector("#ordReset"); await pg.click("#ordReset"); await pg.wait_for_timeout(700)
        print("reset:", [x.strip()[:25] for x in await pg.locator(".order-list .ord-t").all_inner_texts()])
        print("errors:", errs); await b.close()
asyncio.run(main())
