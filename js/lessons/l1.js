(function(global){
'use strict';
global.DOCKSIDE_L1_LESSON={
 id:'L1',title:'The Launch-Day Website',
 lesson:{
 hook:{scene:'works-on-my-machine',caption:'The site works on Arjun’s laptop. On the server, the same site is broken. “But it worked yesterday!”',cta:'Why does this happen?'},
 reveal:[
 {id:'what-is-container',sceneStep:'crate-appears',caption:'A container is a sealed box holding your app and everything it needs.',termTag:{object:'crate',term:'container'},concept:'container',metaphorBreaks:'A container shares the host machine’s kernel. It is not a full virtual machine.',goDeeper:'Docker uses namespaces to isolate process views and cgroups to account for and limit resources.',poke:'Tap the crate: inside are the app, its runtime, libraries and supporting files.'},
 {id:'what-is-image',sceneStep:'blueprint-catalogue',caption:'A blueprint describes what goes into a container. Docker calls this blueprint an image. The nginx image can make matching containers.',termTag:{object:'blueprint',term:'image'},concept:'image',metaphorBreaks:'An image is a read-only set of filesystem layers plus metadata, not a physical plan.',goDeeper:'Images are built from ordered, content-addressed layers. Containers add a writable layer at runtime.',poke:'Tap the blueprint: it contains the filesystem and startup instructions used to create the container.'},
 {id:'terminal-basics',sceneStep:'terminal-intro',caption:'This is a terminal: a place to type instructions. The $ prompt is where you type; Enter runs the instruction and the output is the result. Clear only removes text. This simulator cannot hurt your computer.',termTag:{object:'instruction desk',term:'terminal prompt'},concept:'terminal',metaphorBreaks:'A real terminal can run powerful commands. This page is a safe simulator and only changes its pretend Docker world.',goDeeper:'A shell reads a command line, starts a process and displays its standard output and error streams.',poke:'Try pressing Enter in the guided command. The simulator shows the result below.'},
 {id:'port-publishing',sceneStep:'port-door',caption:'The app is running, but customers still cannot reach it. A port is like a door from your machine to the app inside the container.',termTag:{object:'door',term:'port publishing'},concept:'port-publishing',metaphorBreaks:'A published port is a host-to-container network mapping, not a physical door or a firewall rule by itself.',goDeeper:'Docker configures NAT and firewall rules to forward host-port traffic to a container port. Here 8080:80 means host 8080 forwards to container 80.',poke:'The outside door is host port 8080; the web server listens on container port 80.'}
 ],
 watch:[{command:'docker run nginx',annotations:[{token:'docker',says:'the tool that talks to the Docker engine'},{token:'run',says:'create and start a container'},{token:'nginx',says:'which image blueprint to use'}]}],
 predict:[{id:'predict-port',prompt:'After this, can customers reach the site?',options:[{thumb:'door-closed',icon:'🚪',label:'Door closed · not reachable'},{thumb:'door-open',icon:'🚪',label:'Door open · reachable'}],correctIndex:0,explainWrong:{1:'The container starts, but no host port was published. Running is not the same as reachable.'}}],
 try:[
 {rung:'worked',concept:'container',instruction:'The command is filled in. Press Enter and watch the container appear.',prefill:'docker run -p 8080:80 nginx',expected:'docker run -p 8080:80 nginx',accept:['docker run -p 8080:80 nginx']},
 {rung:'completion',concept:'container',instruction:'Complete the command by naming your container. Choose one flag, then press Enter.',template:'docker run -d ___ nginx',choices:['--name web','-p 8080:80','--memory 128m'],prefill:'',expected:'docker run -d --name web nginx',accept:['docker run -d --name web nginx']},
 {rung:'free',concept:'docker-run',instruction:'Situation: the launch is starting. Get the website running in the background with the name web.',goal:'Launch the website in the background and give it the name web.',prefill:'',accept:['docker run -d --name web nginx']}
 ],
 recall:[
 {type:'scene-pick',prompt:'Which scene shows a stopped container?',correct:'stopped',options:[{value:'stopped',icon:'📦',label:'A crate resting with a paused marker'},{value:'running',icon:'📦',label:'A crate glowing and running'},{value:'image',icon:'📘',label:'A blueprint in the catalogue'}]},
 {type:'scene-pick',prompt:'Which scene shows an image?',correct:'image',options:[{value:'container',icon:'📦',label:'A running crate'},{value:'image',icon:'📘',label:'A reusable blueprint'}]},
 {type:'scene-pick',prompt:'Which scene lets customers reach the app?',correct:'published',options:[{value:'closed',icon:'🚪',label:'A closed door'},{value:'published',icon:'🚪',label:'An open published door'}]}
 ],
 concepts:['container','image','docker-run','port-publishing'],conceptMap:{container:'A4',image:'A4',terminal:'A3','docker-run':'B1','port-publishing':'E1'}
 }
};
})(window);