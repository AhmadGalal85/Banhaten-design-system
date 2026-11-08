const styles=__STYLES__;
const page=await figma.getNodeByIdAsync('172:2047');await figma.setCurrentPageAsync(page);
const section=await figma.getNodeByIdAsync('6881:2805');const sample=await figma.getNodeByIdAsync('379:84811');await figma.loadFontAsync(sample.fontName);
const createdNodeIds=[];const targets=[];
function text(content,size,width){const n=figma.createText();n.fontName=sample.fontName;n.fontSize=size;n.characters=content;n.textAutoResize='HEIGHT';n.resize(width,n.height);n.fills=[{type:'SOLID',color:{r:.09,g:.13,b:.21}}];createdNodeIds.push(n.id);return n;}
for(const s of styles){
 const name='Style '+String(s.ordinal).padStart(3,'0');if(section.children.some(n=>n.name===name))continue;
 const card=figma.createAutoLayout('VERTICAL',{name,itemSpacing:16,paddingTop:24,paddingBottom:24,paddingLeft:24,paddingRight:24});section.appendChild(card);createdNodeIds.push(card.id);card.x=32+((s.ordinal-1)%5)*1000;card.y=400+Math.floor((s.ordinal-1)/5)*520;card.cornerRadius=16;card.fills=[{type:'SOLID',color:{r:1,g:1,b:1}}];
 const title=text(name,20,880);card.appendChild(title);if(s.source)title.hyperlink={type:'URL',value:s.source};
 const meta=text(s.parameters,11,880);card.appendChild(meta);
 const row=figma.createAutoLayout('HORIZONTAL',{name:'Five people',itemSpacing:20});card.appendChild(row);createdNodeIds.push(row.id);
 for(const [age,label] of [['28','01 · Woman in hijab'],['35','02 · Wavy hair and beard'],['42','03 · Natural curls'],['26','04 · Glasses'],['58','05 · Silver bob']]){
  const col=figma.createAutoLayout('VERTICAL',{name:label,itemSpacing:10});row.appendChild(col);createdNodeIds.push(col.id);
  const portrait=figma.createRectangle();portrait.name='Portrait · '+label;portrait.resize(160,160);portrait.cornerRadius=16;portrait.fills=[{type:'SOLID',color:{r:.92,g:.94,b:.97}}];col.appendChild(portrait);createdNodeIds.push(portrait.id);
  const labelNode=text(label,11,160);col.appendChild(labelNode);
  const circle=figma.createEllipse();circle.name='40px avatar preview';circle.resize(40,40);circle.fills=[{type:'SOLID',color:{r:.92,g:.94,b:.97}}];col.appendChild(circle);createdNodeIds.push(circle.id);
  targets.push({style:s.ordinal,age,nodeId:portrait.id,circleId:circle.id,cardId:card.id});
 }
}
section.resizeWithoutConstraints(5100,11000);return {createdNodeIds,mutatedNodeIds:[section.id],targets};
