import json
P=[('160.7',1,'Dance of the gods','Kannur, Kerala','CNN'),('160.4',1,'Theyyam at the fire','Kannur, Kerala','CNN'),('207',1,'Kandanar Kelan','Kerala',''),('202',1,'Bhoota Kola','',''),
('203',2,'Five hands, two legs','Ettikulam, Kerala','CNN'),('196.3',2,'Mid-air','Kannur, Kerala','CNN'),('193',2,'Shield to shield','Kannur, Kerala','CNN'),('104.0',2,'Salute at full gallop','Army Day, Bengaluru','BLR'),('104.1',2,'Balancing act','Army Day, Bengaluru','BLR'),
('188.0',3,'No Smoking','Varanasi','VNS'),('282c',3,'Walk in sync','Jaisalmer','JSA'),('66.0',3,'The calm one','',''),('576',3,'Reflection','Kukkarahalli lake, Mysuru','MYQ'),('240.3',3,'On the ice','Iceland','KEF'),('51.7c',3,'Monk on the bridge','Angkor, Cambodia','SAI'),
('81.1',4,'Boat at rest','Arabian Sea coast',''),('73.0',4,'Two lines, one city','Namma Metro, Bengaluru','BLR'),('253',4,'Black and blue ice','Jökulsárlón, Iceland','KEF'),('64',4,'Echoes in nature','',''),('50.4c',4,'Above the trees','Vang Vieng, Laos','VTE'),
('126.1',5,'Aurora, turning','Tromsø, Norway','TOS'),('288.2',5,'Eclipse at sunset','Udaipur','UDR'),('138',5,'Sainte-Chapelle','Paris','CDG'),('16.2',5,'Four roofs','Yu Garden, Shanghai','PVG')]
if __name__=='__main__':
    from playwright.sync_api import sync_playwright;import random,glob,os
    for f in glob.glob('tag-*.png'):os.remove(f)
    F=open('/home/claude/work/ck/fonts_test.css').read();S="font-family:'Cormorant Garamond',serif;font-weight:400;letter-spacing:-.02em;line-height:1"
    with sync_playwright() as p:
        b=p.chromium.launch();g=b.new_page(viewport={'width':1800,'height':1500})
        def shot(html,w,h,o,tr=True):
            g.set_viewport_size({'width':w,'height':h});g.set_content(f'<style>{F}*{{box-sizing:border-box;margin:0}}body{{width:{w}px;height:{h}px;overflow:hidden;color:#16213E;font-family:Inter}}</style>{html}');g.evaluate('document.fonts.ready');g.wait_for_timeout(250);g.screenshot(path=o,omit_background=tr)
        shot(f'''<div style="padding:70px 60px"><div style="{S};font-size:390px">Looking <span style="font-family:'Pinyon Script';letter-spacing:0;font-size:1.02em">out</span></div><div style="font-size:92px;line-height:1.35;margin-top:210px">Photographs by<br><b style="font-weight:600">Prashanth Punja</b></div><div style="font-size:62px;margin-top:80px;color:#3b4563">24 photographs, 5 rooms</div></div>''',1800,1500,'title.png')
        shot(f'''<div style="display:flex;height:420px;align-items:center;justify-content:center"><div style="{S};font-size:300px;white-space:nowrap">Looking <span style="font-family:'Pinyon Script';letter-spacing:0;font-size:1.02em">out</span></div></div>''',1500,420,'walk/front.png')
        shot(f'<div style="padding:16px 20px"><div style="{S};font-size:230px">Five rooms.</div><div style="font-size:96px;line-height:1.3;margin-top:56px">Each one shows the photos<br>the way they were taken.</div></div>',1700,640,'walk/intro.png')
        for n,t in((1,'Fire and faith'),(2,'Movement'),(3,'Quiet'),(4,'From above'),(5,'Light'),(6,'Back to your seat'),(7,'Way out')):
            shot(f'''<div style="height:190px;background:#EFA744;display:flex;align-items:center;gap:36px;padding:0 40px;font-weight:600;font-size:74px">{f'<span style="width:118px;height:118px;border-radius:14px;background:#16213E;color:#EFA744;display:grid;place-items:center;font-size:80px">{n}</span>' if n<6 else ''}<span style="flex:1">{t}</span><svg width="70" height="56" viewBox="0 0 70 56" fill="none" stroke="#16213E" stroke-width="9"><path d="M0 28h62M38 4l25 24-25 24"/></svg></div>''',900,190,f'sign-{n}.png',False)
        for k,r,t,pl,c in P:
            if not c:continue
            random.seed(k);bars=''.join(f'<i style="display:inline-block;width:{random.choice([3,3,5,8])}px;height:64px;background:#16213E;margin-right:{random.choice([3,5,7])}px"></i>' for _ in range(34))
            shot(f'''<div style="height:640px;background:#fbf8f0"><div style="height:92px;background:#EFA744;display:grid;place-items:center"><i style="width:34px;height:34px;border-radius:50%;background:#3a3a3a"></i></div><div style="padding:18px 32px"><div style="font-weight:600;font-size:150px;line-height:1.05;letter-spacing:-.02em">{c}</div><div style="border-top:4px solid;margin:12px 0 18px"></div><div style="font-weight:600;font-size:39px;line-height:1.2">{t}</div><div style="font-size:30px;line-height:1.3;margin-top:8px;color:#3b4563">{pl}</div></div><div style="position:absolute;left:32px;width:356px;bottom:28px;white-space:nowrap;overflow:hidden;height:64px">{bars}</div></div>''',420,640,f'tag-{k}.png',False)
        b.close()
