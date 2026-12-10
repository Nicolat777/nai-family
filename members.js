"use strict";

const entries = [
  ["founder","奶蛙","开创者","双手搭在圆肚子前的奶蛙，是奶家的开创者。原图说，许多喜欢其他成员的人，也同样喜欢奶蛙。"],
  ["egg","奶蛋","家族成员","圆圆的蛋形身体上有两只小黑眼睛。原图提到，在一些人气投票里，奶蛋能和奶蛙掰手腕。"],
  ["little","小奶蛙","家族成员","张开双臂，抬起一只脚，像要蹦进对话框。许多人用它的表情包。"],
  ["mouse","奶鼠","家族成员","两只大圆耳朵，身后拖着细尾巴。奶鼠贪吃，和奶粉是一对欢喜冤家。"],
  ["bean","奶豆","家族成员","小小的一颗，圆身体下露出两只脚。"],
  ["dog","奶狗","家族成员","深色耳朵垂在两边，总是咧嘴笑。乐观的奶狗爱去找奶屎。"],
  ["pink","奶粉","家族成员","粉色的身体，双手叉腰。原图把奶粉和奶鼠称作欢喜冤家。"],
  ["hen","奶鸡","家族成员","红鸡冠，扇形尾羽。图里关于奶鸡的记载很直接：它可以生出奶蛋。"],
  ["cat","奶猫","家族成员","两只尖耳朵，安安静静地蹲着。原图形容奶猫冷门又可爱。"],
  ["poo","奶屎","家族成员","金黄色的身体一圈圈盘起，顶端有个小尖。喜欢它的人虽少，却很喜欢它。"],
  ["soy","豆奶","家族成员","按奶神教族谱设定，豆奶是奶娃和豆包杂交的产物。它留着深色短发，有人形的面孔和奶黄色的身体。"],
  ["rabbit","奶兔","家族成员","两只长耳朵高高竖起。参考图在这里截断，留下了奶兔的名字和形象。"],
  ["fish","奶鱼","家族成员","身体斜向上翘，尾鳍朝左下方伸出。参考图在这里截断，留下了奶鱼的名字和形象。"],
  ["sigma","西格玛奶娃","家族成员","也叫奶格玛。它托着下巴，圆脸下是一对格外宽厚的肩膀。"],
  ["bottle","奶瓶","家族成员","上窄下宽的黄色身体，肚皮是奶白色。奶史_ 的《选择奶瓶还是奶蛙？》封面里，它站在奶蛙左边。"]
];
const sourcePages = {
  founder: "https://naiwahub.com/zh/memes/ghn-nailongnaiwa-40dd4acd59d0",
  soy: "https://naiwahub.com/zh/assets?character=soy",
  rabbit: "https://naiwahub.com/zh/memes/dot-naiwa-1138",
  bottle: "https://www.bilibili.com/video/BV17vYT6MEdQ/"
};
window.members = entries.map(([id,name,kind,description]) => {
  const extension = ["founder", "rabbit", "bottle"].includes(id) ? "jpg" : "webp";
  return {
    id, name, kind, description, familyType: "家族角色",
    portrait: "assets/portraits/" + id + "." + extension,
    source: sourcePages[id] || "https://milkyfrog.com/"
  };
});
const relationships = {
  egg:["hen","由奶鸡生出"],hen:["egg","可以生出奶蛋"],
  mouse:["pink","与奶粉是欢喜冤家"],pink:["mouse","与奶鼠是欢喜冤家"],
  dog:["poo","爱找奶屎"],poo:["dog","奶狗爱来找它"]
};
