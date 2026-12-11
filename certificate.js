"use strict";

// A single JPEG page keeps the browser's CJK and emoji glyphs intact in any PDF viewer.
function memberCertificate(member, portrait, characterName) {
  const canvas = document.createElement("canvas");
  canvas.width = 2100;
  canvas.height = 1485;
  const ctx = canvas.getContext("2d");
  ctx.scale(1.5, 1.5);
  ctx.fillStyle = "#fffcf3";
  ctx.fillRect(0, 0, 1400, 990);
  ctx.strokeStyle = "#c1a15c";
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, 1328, 918);
  ctx.lineWidth = 1;
  ctx.strokeRect(45, 45, 1310, 900);
  const serif = '"Songti SC","Noto Serif CJK SC",serif';
  const sans = '"PingFang SC","Microsoft YaHei",sans-serif';
  function line(text, x, y, font, color) {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }
  ctx.globalCompositeOperation = "multiply";
  const ratio = Math.min(475 / portrait.naturalWidth, 580 / portrait.naturalHeight);
  const width = portrait.naturalWidth * ratio, height = portrait.naturalHeight * ratio;
  ctx.drawImage(portrait, 1044 - width / 2, 495 - height / 2, width, height);
  ctx.globalCompositeOperation = "source-over";
  line("奶神教", 115, 160, "600 34px "+serif, "#81632d");
  line("成员证书", 110, 320, "700 96px "+serif, "#443624");
  line("此证颁予", 115, 457, "28px "+sans, "#786d56");
  let size = 64;
  ctx.font = "600 "+size+"px "+sans;
  const measured = ctx.measureText(member.name).width;
  if (measured > 680) size = Math.floor(size * 680 / measured);
  line(member.name, 114, 558, "600 "+size+"px "+sans, "#443624");
  ctx.fillStyle = "#c9af72";
  ctx.fillRect(115, 593, 670, 2);
  line("欢迎成为奶神教的一员。", 115, 662, "32px "+serif, "#534831");
  line("加入日期　"+member.date, 115, 855, "27px "+sans, "#786d56");
  if (characterName) {
    ctx.textAlign = "center";
    line("证件角色　"+characterName, 1044, 855, "27px "+sans, "#786d56");
  }

  const binary = atob(canvas.toDataURL("image/jpeg", 0.95).split(",")[1]);
  const jpeg = Uint8Array.from(binary, char => char.charCodeAt(0));
  const pieces = [];
  const offsets = [0];
  let length = 0;
  function append(part) {
    pieces.push(part);
    length += typeof part === "string" ? part.length : part.byteLength;
  }
  function object(...parts) {
    offsets.push(length);
    append((offsets.length-1)+" 0 obj\n");
    parts.forEach(append);
    append("\nendobj\n");
  }
  // PDF syntax is ASCII; only the image stream contains binary bytes.
  append("%PDF-1.4\n");
  object("<< /Type /Catalog /Pages 2 0 R >>");
  object("<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  object("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595.41] /Resources << /XObject << /Portrait 4 0 R >> >> /Contents 5 0 R >>");
  object("<< /Type /XObject /Subtype /Image /Width "+canvas.width+" /Height "+canvas.height+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+jpeg.length+" >>\nstream\n", jpeg, "\nendstream");
  const commands = "q 842 0 0 595.41 0 0 cm /Portrait Do Q\n";
  object("<< /Length "+commands.length+" >>\nstream\n"+commands+"endstream");
  const xref = length;
  append("xref\n0 "+offsets.length+"\n0000000000 65535 f \n");
  for (const offset of offsets.slice(1)) append(String(offset).padStart(10,"0")+" 00000 n \n");
  append("trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n");
  return new Blob(pieces, {type:"application/pdf"});
}
