import re,os,sys
S='src/'
r=lambda f:open(S+f,encoding='utf-8').read()
head=r('head.html').replace("internetsiz çalışan bir matematik macera oyunu.","internetsiz çalışan bir matematik macera oyunu. Ebeveyn için PIN korumalı ilerleme paneli de vardır.")
js=r('part_head.js')+r('part_poss.js')+r('part_gen.js')+r('part_main.js')+r('part_panel.js')+r('part_durak.js')+'\nhome();\n}\n'
def page(pwa):
    h=head
    if pwa:
        h+='''<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="ikon-180.png">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<script>window.HC_PWA=1</script>
'''
    data='<script src="icerik.js"></script>\n<script src="bulut-ayar.js"></script>\n' if pwa else '<script>\n'+r('icerik.js')+'\n</script>\n'
    return h+'<style>\n'+r('style.css')+'</style>\n</head>\n<body>\n'+r('body.html')+'\n'+data+'<script>\n'+js+'</script>\n</body>\n</html>\n'
os.makedirs('build/uygulama',exist_ok=True)
import shutil
[shutil.copy(S+d+'/'+f,'build/uygulama/'+f) for d in ('static','static-doc') for f in os.listdir(S+d)]
open('build/uygulama/index.html','w',encoding='utf-8').write(page(True))
open('build/uygulama/icerik.js','w',encoding='utf-8').write(r('icerik.js'))
open('build/hamamcan-oyunu.html','w',encoding='utf-8').write(page(False))
print('ok')
