
document.addEventListener('DOMContentLoaded',()=>{
  const btn=document.getElementById('say-hi');
  const input=document.getElementById('your-name');
  const greet=document.getElementById('greeting');

  btn.onclick=()=>{
    const val=input.value.trim();
    if(!val){alert("Enter your name");return;}
    greet.hidden=false;
    greet.textContent="Hi "+val+"! Welcome to BlueCorp.";
  };

  const form=document.getElementById('contact-form');
  const result=document.getElementById('result');

  form.onsubmit=(e)=>{
    e.preventDefault();
    const data=new FormData(form);
    if(!data.get('name')||!data.get('email')||!data.get('message')){
      result.textContent="Please fill all required fields.";
      return;
    }
    result.innerHTML = "<b>Submitted:</b><br>"+ 
      "Name: "+data.get('name')+"<br>"+
      "Email: "+data.get('email')+"<br>"+
      "Phone: "+data.get('phone')+"<br>"+
      "Message: "+data.get('message');
  };
});
