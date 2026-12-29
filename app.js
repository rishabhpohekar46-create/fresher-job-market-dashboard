// Launchpad dashboard — all records below are illustrative demo data, not live job-market research.
const jobs = [
  {role:"Java Developer",category:"Software",level:"Fresher",salary:5.4,city:"Bengaluru",skills:["Java","SQL","Spring Boot","Git"]},
  {role:"Backend Developer",category:"Software",level:"Fresher",salary:5.8,city:"Hyderabad",skills:["Java","SQL","REST APIs","Git"]},
  {role:"Frontend Developer",category:"Software",level:"Internship",salary:3.2,city:"Pune",skills:["JavaScript","React","HTML","CSS"]},
  {role:"Python Developer",category:"Software",level:"Fresher",salary:5.1,city:"Bengaluru",skills:["Python","SQL","Git","APIs"]},
  {role:"Data Analyst",category:"Data",level:"Fresher",salary:4.6,city:"Pune",skills:["SQL","Python","Excel","Power BI"]},
  {role:"Business Analyst Intern",category:"Data",level:"Internship",salary:2.8,city:"Mumbai",skills:["Excel","SQL","Power BI"]},
  {role:"Cloud Engineer",category:"Cloud",level:"Fresher",salary:6.2,city:"Hyderabad",skills:["AWS","Linux","Networking","Python"]},
  {role:"DevOps Intern",category:"Cloud",level:"Internship",salary:3.5,city:"Bengaluru",skills:["Linux","AWS","Docker","Git"]},
  {role:"UI/UX Designer",category:"Design",level:"Fresher",salary:4.2,city:"Delhi",skills:["Figma","Prototyping","Research"]},
  {role:"QA Engineer",category:"Software",level:"Fresher",salary:4.1,city:"Chennai",skills:["Testing","SQL","Java","API Testing"]},
  {role:"React Developer",category:"Software",level:"Internship",salary:3.0,city:"Mumbai",skills:["React","JavaScript","CSS","Git"]},
  {role:"Data Engineer",category:"Data",level:"Fresher",salary:6.0,city:"Gurugram",skills:["Python","SQL","AWS","ETL"]}
];
const skills = ["Java","SQL","Python","JavaScript","AWS","Git","React","Linux","Excel","Docker","Spring Boot","Power BI"];
const cities = ["Bengaluru","Hyderabad","Pune","Mumbai","Delhi","Chennai","Gurugram","Noida"];
function median(a){const s=[...a].sort((x,y)=>x-y),m=Math.floor(s.length/2);return s.length?(s.length%2?s[m]:(s[m-1]+s[m])/2):0;}
const $ = id => document.getElementById(id);
let filtered = [...jobs];
function formatSalary(n){return `₹${n.toFixed(1)}L`;}
function render(){
  const role=$("roleFilter").value, level=$("experienceFilter").value;
  filtered=jobs.filter(j=>(role==="All"||j.category===role)&&(level==="All"||j.level===level));
  const cityCount=new Set(filtered.map(j=>j.city)).size;
  const mid=median(filtered.map(j=>j.salary));
  $("jobsMetric").textContent=filtered.length;
  $("skillsMetric").textContent=new Set(filtered.flatMap(j=>j.skills)).size;
  $("citiesMetric").textContent=cityCount;
  $("salaryMetric").textContent=filtered.length?formatSalary(mid):"—";
  renderSkills();renderSalaries();renderLocations();renderTable();
}
function renderSkills(){
  const counts=skills.map(s=>({name:s,count:filtered.reduce((n,j)=>n+(j.skills.includes(s)?1:0),0)})).sort((a,b)=>b.count-a.count).slice(0,6);
  const max=Math.max(...counts.map(x=>x.count),1);
  $("skillsChart").innerHTML=counts.length&&counts.some(x=>x.count)?counts.map(x=>`<div class="bar-row"><span class="bar-label">${x.name}</span><div class="bar-track"><div class="bar-fill" style="width:${x.count/max*100}%"></div></div><span class="bar-value">${Math.round(x.count/Math.max(filtered.length,1)*100)}%</span></div>`).join(""):'<div class="empty-state">No matching skills for these filters.</div>';
}
function renderSalaries(){
  const groups=["Software","Data","Cloud","Design"].map(c=>{const a=filtered.filter(j=>j.category===c);return{name:c,mid:median(a.map(j=>j.salary))};}).filter(x=>x.mid);
  const max=Math.max(...groups.map(x=>x.mid),1);
  $("salaryChart").innerHTML=groups.length?groups.map(x=>`<div class="salary-row"><span class="salary-name">${x.name}</span><div class="salary-track"><div class="salary-fill" style="width:${x.mid/max*100}%"></div></div><span class="salary-value">${x.mid.toFixed(1)}L</span></div>`).join(""):'<div class="empty-state">No salary records match these filters.</div>';
}
function renderLocations(){
  const counts=cities.map(city=>({city,count:filtered.filter(j=>j.city===city).length})).filter(x=>x.count).sort((a,b)=>b.count-a.count);
  $("locationsList").innerHTML=counts.length?counts.map((x,i)=>`<div class="location-row"><span class="city-icon">${["B","H","P","M","D","C","G","N"][cities.indexOf(x.city)]}</span><div class="city-info"><strong>${x.city}</strong><small>${x.count} sample role${x.count===1?"":"s"}</small></div><span class="city-count">${Math.round(x.count/filtered.length*100)}%</span></div>`).join(""):'<div class="empty-state">No locations to display.</div>';
}
function renderTable(){
  $("rolesTable").innerHTML=filtered.length?filtered.map(j=>`<tr><td>${j.role}</td><td>${j.category}</td><td><span class="level-pill">${j.level}</span></td><td>${formatSalary(j.salary)}</td></tr>`).join(""):'<tr><td colspan="4">No roles match your filters.</td></tr>';
}
["roleFilter","experienceFilter"].forEach(id=>$(id).addEventListener("change",render));
$("resetBtn").addEventListener("click",()=>{$("roleFilter").value="All";$("experienceFilter").value="All";render();});
$("exportBtn").addEventListener("click",()=>{
  const rows=[["Role","Category","Experience","Illustrative median CTC (LPA)","City","Skills"],...filtered.map(j=>[j.role,j.category,j.level,j.salary,j.city,j.skills.join("; ")])];
  const csv=rows.map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(",")).join("\n");
  const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"}),url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="launchpad-job-market-demo.csv";a.click();URL.revokeObjectURL(url);
});
$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
document.querySelectorAll(".nav-item").forEach(a=>a.addEventListener("click",()=> $("sidebar").classList.remove("open")));
render();