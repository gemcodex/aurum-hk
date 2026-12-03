const get=id=>document.getElementById(id);
function scenario(row,price){
 
 const stress=sheets['同業三年'].find(r=>r[0]===row[0]);
 const preTax=(price-4000)*row[1]*7.8299/1e6, base=row[3]/(1-row[2]);
 const change=preTax-(Math.max(0,base+preTax)-Math.max(0,base))*row[2];
 const fcf=row[4]+change;
 return [row[0],row[1],row[3]+change,fcf,row[5],stress[6]+3*(stress[5]-fcf)];
}
function showTable(rows){
 const table=get('table');table.replaceChildren();
 rows.forEach((row,i)=>{const tr=table.insertRow();for(const value of row){const td=document.createElement(i?'td':'th');tr.append(td);if(typeof value==='string'&&value.startsWith('https://')){const a=document.createElement('a');a.href=value;a.textContent='來源';a.target='_blank';a.rel='noopener';td.append(a)}else td.textContent=typeof value==='number'?value.toLocaleString('zh-HK',{maximumFractionDigits:3}):value??'—'}})
}
function render(){
 const name=get('tab').value,controls=get('controls');controls.replaceChildren();get('title').textContent=name;
 if(name==='12股比較'){controls.innerHTML='<label>2027E 情景金價（美元／盎司） <output id="price"></output><br><input aria-label="金價" id="slider" type="range" min="2000" max="5000" step="10" value="3500"></label><p>以 4,000 美元為基準，固定權益售量、邊際稅率及其他商品價格。</p>';const draw=()=>{let p=Number(get('slider').value);get('price').textContent=p.toLocaleString();showTable([['公司','權益產量（千盎司）','盈利（十億港元）','FCF（十億港元）','正常稅率下每升 US$100 盈利增量（十億港元）','三年末淨債務（十億港元）'],...sheets[name].slice(1,13).map(r=>scenario(r,p))])};get('slider').oninput=draw;draw()}
 else{controls.innerHTML='<label>篩選資料 <input id="search" type="search" placeholder="公司、期間或礦山"></label>';const rows=sheets[name],draw=()=>{const query=get('search').value.trim().toLowerCase();showTable([rows[0],...rows.slice(1).filter(row=>row.join(' ').toLowerCase().includes(query))])};get('search').oninput=draw;draw()}
}
for(const name of ['12股比較',...Object.keys(sheets).filter(n=>n!=='12股比較')])get('tab').add(new Option(name,name));
get('tab').onchange=render;render();
