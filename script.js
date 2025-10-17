document.addEvenListner("DOMContentLoaded",()=>{
	const loginForm=document.getElementById("loginForm");
	if(loginForm){
		loginForm.addEvenListner("submit",function(e){
			e.preventDefault();
			
			const name = document .getElementById("studentName").value;
			const id = document .getElementById("studentid").value;
			const teacher= document .getElementById("teacherName").value;
			const Password = document .getElementById("exam password").value;
			
		if (password==="examl23"){
			sessionStorage.setItem("studentName",name);
			window.location.href="exam.html);
		}else{
			alert(Invalid exam password!");
		} 
		});
	}
	const examform= document. getElementById("examForm=documentById("examForm");
	if (examForm){
		examForm.addEvenListener("submit",function(e){
			e.preventDefault();
			let score=0;
			if(document.query Selector('input[name="q1"]:checked')?.value==="Paris")score++;			
		if(document.query Selector('input[name="q2"]:checked')?.value==="Java Script")score++;	
window.location.href='result.html?score=${score}';
		});
	}
});	
				