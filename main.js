// Tiny interactive bits and modular hooks
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle (simple)
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle) {
  toggle.addEventListener('click', ()=> {
    if (nav.style.display === 'flex') nav.style.display = '';
    else nav.style.display = 'flex';
  });
}

// Contact form handler (client-only demo)
function handleForm(e){
  e.preventDefault();
  const form = e.target;
  const status = document.getElementById('formStatus');
  status.textContent = 'Sending...';
  // mock submit
  setTimeout(()=>{
    status.textContent = 'Thanks — we received your message.';
    form.reset();
  }, 700);
  return false;
}
window.handleForm = handleForm;

/* Modular plug for workflow data
   Later you can call renderWorkflow(json) which updates #workflow dynamically.
   Example shape:
   {
     title: "How RuPi coordinates agents",
     steps: [
       {name:"Intent Recognition", desc:"..."},
       ...
     ],
     diagramUrl: "assets/workflow-diagram.png"
   }
*/
function renderWorkflow(data){
  const section = document.getElementById('workflow');
  if(!section) return;
  if(data.diagramUrl){
    const img = section.querySelector('.workflow-diagram img');
    if(img) img.src = data.diagramUrl;
  }
  if(data.title){
    const h3 = section.querySelector('.workflow-left h3');
    if(h3) h3.textContent = data.title;
  }
  if(Array.isArray(data.steps)){
    const ul = section.querySelector('.workflow-list');
    if(ul){
      ul.innerHTML = '';
      data.steps.forEach(s=>{
        const li = document.createElement('li');
        li.innerHTML = `<strong>${s.name}</strong> — ${s.desc || ''}`;
        ul.appendChild(li);
      });
    }
  }
}
window.renderWorkflow = renderWorkflow;
