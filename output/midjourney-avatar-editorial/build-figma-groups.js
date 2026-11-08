const styles=__STYLES__;
const page=await figma.getNodeByIdAsync('172:2047');await figma.setCurrentPageAsync(page);
const section=await figma.getNodeByIdAsync('__SECTION__');const offset=__OFFSET__;const sample=await figma.getNodeByIdAsync('379:84811');await figma.loadFontAsync(sample.fontName);
const created=[];const targets=[];
function text(value,size,width){const n=figma.createText();n.fontName=sample.fontName;n.fontSize=size;n.characters=value;n.textAutoResize='HEIGHT';n.resize(width,n.height);n.fills=[{type:'SOLID',color:{r:.09,g:.13,b:.21}}];created.push(n.id);return n;}
for(const s of styles){
 const name='Style '+String(s.ordinal).padStart(3,'0');if(section.children.some(n=>n.name===name))continue;
 const card=figma.createAutoLayout('VERTICAL',{name,itemSpacing:14,paddingTop:24,paddingBottom:24,paddingLeft:24,paddingRight:24});section.appendChild(card);created.push(card.id);card.x=32+((s.ordinal-1-offset)%5)*1160;card.y=350+Math.floor((s.ordinal-1-offset)/5)*960;card.cornerRadius=16;card.fills=[{type:'SOLID',color:{r:1,g:1,b:1}}];
 const title=text(name,24,1080);card.appendChild(title);title.hyperlink={type:'URL',value:s.source};
 const meta=text('Source settings: '+s.params.join(' '),11,1080);card.appendChild(meta);
 for(const [label,kinds] of [['Avatars · looking at the camera',[['avatar-38','Man'],['avatar-30','Woman in hijab'],['avatar-22','Young man']]],['Article images',[['editorial-workspace','Workspace'],['editorial-landscape','Landscape'],['editorial-architecture','Architecture']]]]){
  card.appendChild(text(label,14,1080));const row=figma.createAutoLayout('HORIZONTAL',{name:label,itemSpacing:24});card.appendChild(row);created.push(row.id);
  for(const [kind,caption] of kinds){const col=figma.createAutoLayout('VERTICAL',{name:caption,itemSpacing:10});row.appendChild(col);created.push(col.id);const image=figma.createRectangle();image.name=kind;image.resize(344,kind.startsWith('avatar')?344:193.5);image.cornerRadius=16;image.fills=[{type:'SOLID',color:{r:.9,g:.92,b:.95}}];col.appendChild(image);created.push(image.id);col.appendChild(text(caption,12,344));let circleId=null;if(kind.startsWith('avatar')){const circle=figma.createEllipse();circle.name='40px avatar preview';circle.resize(40,40);circle.fills=[{type:'SOLID',color:{r:.9,g:.92,b:.95}}];col.appendChild(circle);circleId=circle.id;created.push(circle.id);}targets.push({style:s.ordinal,kind,nodeId:image.id,circleId,cardId:card.id});}
 }
}
return {createdNodeIds:created,mutatedNodeIds:[section.id],targets};
