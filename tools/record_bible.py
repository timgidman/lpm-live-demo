# Iron John reads one whole book (KJV). Commits to the 'audio' branch every few chapters.
import json,re,sys,subprocess,os,time,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
i=int(sys.argv[1])
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
name,chapters=json.load(open('LPM-IBA/kjv.json'))[i]
repo=os.environ['AUDIO_REPO'];os.makedirs('out',exist_ok=True)
def git(*a,check=True):return subprocess.run(['git','-C',repo,*a],check=check)
def have(p):return subprocess.run(['git','-C',repo,'cat-file','-e','HEAD:'+p],capture_output=True).returncode==0
def publish(files):
    for attempt in range(30):
        git('fetch','-q','--depth=1','origin','audio');git('reset','-q','--soft','FETCH_HEAD');git('read-tree','HEAD')
        for p in files:
            h=subprocess.check_output(['git','-C',repo,'hash-object','-w',os.path.abspath('out/'+os.path.basename(p))],text=True).strip()
            git('update-index','--add','--cacheinfo','100644,%s,%s'%(h,p))
        tree=subprocess.check_output(['git','-C',repo,'write-tree','--missing-ok'],text=True).strip()
        c=subprocess.check_output(['git','-C',repo,'commit-tree',tree,'-p','HEAD','-m','Iron John: %s'%name],text=True).strip()
        if git('push','-q','origin',c+':refs/heads/audio',check=False).returncode==0:return
        time.sleep(3+attempt)
    sys.exit('could not publish')
done=[]
for ch,verses in enumerate(chapters,1):
    stem='iron-john/%d-%d'%(i,ch)
    if have(stem+'.mp3'):continue
    audio=[];starts=[];n=0;r=24000
    def say(t,pause):
        global n,r
        x,r=k.create(t,voice='am_michael',speed=0.9,lang='en-us')
        audio.extend([x,np.zeros(int(r*pause),dtype=x.dtype)]);n+=len(x)+int(r*pause)
    say('%s, chapter %d.'%('Psalms' if i==18 else name,ch),0.6)
    for v in verses:
        starts.append(round(n/r,2))
        say(re.sub(r'[\[\]{}]','',v).replace('LORD','Lord'),0.45)
    sf.write('t.wav',np.concatenate(audio),r)
    base='out/%d-%d'%(i,ch)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','t.wav','-ac','1','-b:a','32k',base+'.mp3'],check=True)
    json.dump(starts,open(base+'.json','w'))
    done+=[stem+'.mp3',stem+'.json']
    if len(done)>=10:publish(done);done=[]
if done:publish(done)
