// Tách note căn → form. Chép từ apps_script\app.html; 29/12 bản này sửa thêm: mã không dấu chấm, giá đủ số 0, tên nằm cạnh SĐT (app.html chưa có)
// ===== TÁCH NOTE → form =====
function bd(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[đĐ]/g,'d').toLowerCase()}
function hoa(s){return String(s||'').trim().replace(/\s+/g,' ')}
function chuanMa(p,s,lumi){p=p.toUpperCase();s=s.replace(/\s/g,'').toUpperCase();var m;
  if((m=p.match(/^S(\d)$/))&&/^\d{6}$/.test(s)&&!lumi){p='S'+m[1]+s.slice(0,2);s=s.slice(2)}
  if(/^G\d$/.test(p))return ['Sola '+p+'.'+s,'Sola'];if(/^I\d$/.test(p))return ['Imper '+p+'.'+s,'Imper'];if(/^A\d$/.test(p))return ['Lumiere '+p+'.'+s,'Lumier'];
  if(/^[A-D]$/.test(p))return ['Mas '+p+'.'+s,'Mas'];if(/^S[12]$/.test(p)&&lumi)return ['Lumi '+p+'.'+s,'LUMI'];
  if((m=p.match(/^S([1-4])0\d$/)))return [p+'.'+s,'S'+m[1]];if((m=p.match(/^(SA|GS|TC|TK)\d$/)))return [p+'.'+s,m[1]];return [p+'.'+s,p.replace(/\d+$/,'')]}
function tach(t){t=String(t||'').normalize('NFC');var o={},T=t.replace(/(\d)\/(?=\d)/g,'$1¦'),seg=T.split(/\s*\/\s*|\n|;|\||\s-\s/).map(function(s){return s.replace(/¦/g,'/').trim()}).filter(Boolean),tu=[];
  seg.forEach(function(s){var m=s.match(/^\s*([^:：]{1,25}?)\s*[:：]\s*(.*)$/);if(!m){tu.push(s);return}var k=bd(m[1]),v=m[2].trim();
    if(/ma can|^ma$|^can$/.test(k))o.maR=v;else if(/sdt|so dien thoai|^dt$|phone|^so$/.test(k))o.sdt=v;else if(/loai|dong can/.test(k))o.dongR=v;else if(/dien tich/.test(k))o.dtR=v;
    else if(/tinh trang|noi that|^do$/.test(k))o.noiR=v;else if(/ngay vao|^vao/.test(k))o.vaoR=v;else if(/gia/.test(k))o.giaR=v;else if(/nguon/.test(k))o.nguon=v;
    else if(/phi|^hh|hoa hong/.test(k))o.phi=v;else if(/dong|coc|thanh toan|tien do/.test(k))o.tienR=v;else if(/ten|chu/.test(k))o.ten=v;else tu.push(s)});
  // các đoạn không có nhãn
  tu=tu.filter(function(s){var k=bd(s),m;if(!o.phi&&(m=s.match(/^ph[ií]\s*(?:sale|mg|môi giới)?\s*(.+)$/i))){o.phi=m[1];return false}
    if(!o.nguon&&(m=s.match(/^ngu[oồ]n\s+(.+)$/i))){o.nguon=m[1];return false}return true});
  var tx=tu.join(' / '),all=t,kd=bd(all),m;
  // mã căn
  var lumi=/\blumi\b(?!e|è)/i.test(all)&&!/lumi[eè]r/i.test(all);
  m=String(o.maR||tx).match(/([A-Za-z]{1,3}\d{0,3})\.\s?((?:\d{2}\s)?\d{2}[0-9A-Za-z]{1,4})/);if(!m&&o.maR)m=String(tx).match(/([A-Za-z]{1,3}\d{0,3})\.\s?((?:\d{2}\s)?\d{2}[0-9A-Za-z]{1,4})/);
  if(!m){m=String(o.maR||tx).match(/(?:^|[\s\/])(S[1-4]\s?0\d|SA\d|GS\d|TC\d|TK\d|[GIAV]\d)\s?(\d{4}[A-Za-z]?|\d{2}[A-Za-z]\d{2}[A-Za-z]?)(?![\dA-Za-z]|[\s.]\d{3})/i);if(m){m[0]=m[0].replace(/^[\s\/]+/,'');m[1]=m[1].replace(/\s/g,'')}} // mã viết không có dấu chấm: GS1 0713, G21508
  if(m){var cm=chuanMa(m[1],m[2],lumi);o.ma=cm[0];o.khu=cm[1];o.maGoc=m[0]}
  // SĐT
  m=String(o.sdt||tx).match(/(?:\+?84|0)(?:[\s.]?\d){9}/);o.sdt=m?m[0].replace(/\D/g,'').replace(/^84/,'0'):(o.sdt||'').replace(/\D/g,'');
  // dòng căn
  var dk=bd(o.dongR||tx);if(/shop\s*house|chan de|\bkiot\b|\bki ot\b/.test(bd(all))||(o.dongR&&/\bshop\b|\bsh\b/.test(dk))||(o.maGoc&&/\.\s?\d{2}S/i.test(o.maGoc)))o.dong='Shophouse';else if(/studio|\bstu\b/.test(dk))o.dong='Studio';else if((m=dk.match(/([123])\s*(?:n|pn|ng)\s*\+\s*1/)))o.dong=m[1]+'N+1';else if(/2\s*(?:n|pn)\s*1\b|2\s*(?:n|pn)\s*1\s*(?:wc|vs)/.test(dk))o.dong='2N1';
    else if(/2\s*(?:n|pn)\s*2\b|2\s*(?:n|pn)\s*2\s*(?:wc|vs)/.test(dk))o.dong='2N2';else if(/3\s*(?:n|pn)/.test(dk))o.dong='3N';else if(/2\s*(?:n|pn)/.test(dk))o.dong=/1\s*(?:wc|vs)/.test(dk)?'2N1':'2N2';else if(/1\s*(?:n|pn|ngu)/.test(dk))o.dong='1N';
  // nội thất ("full gỗ"/cơ bản = ĐCB, chỉ "full đồ"/full = FULL)
  var nk=bd(o.noiR||tx);if(/full\s*go|go\s*full|co ban|\bdcb\b|\bcb\b/.test(nk))o.noi='ĐCB';else if(/nguyen ban|\bnb\b|nha trong|\btho\b/.test(nk))o.noi='NB';else if(/full/.test(nk))o.noi='FULL';
  // diện tích
  m=String(o.dtR||((o.dongR||'')+' / '+tx)).match(/(\d{2,3}(?:[.,]\d{1,2})?)\s*(?:m2|m²|m\b|met)/i);if(m)o.dt=m[1].replace('.',',');
  // giá (nghìn): 8tr → 8.000, 8,5tr / 8tr5 → 8.500, "Giá: 8000"
  var gs=String(o.giaR||tx);m=gs.match(/(\d{1,3}(?:[.,]\d{1,3})?)\s*(?:tr|triệu|trieu|củ|cu)\s*(\d)?(?!\d)/i);
  if(m){o.gia=parseFloat(m[1].replace(',','.'))+(m[2]?+m[2]/10:0)}else if(o.giaR&&(m=o.giaR.match(/\d[\d.,]*/))){var x=parseFloat(m[0].replace(/[.,](?=\d{3}\b)/g,'').replace(',','.'));o.gia=x>=1e6?x/1e6:x>=1000?x/1000:x}
  // cọc
  var ck=bd(o.tienR||tx);if((m=ck.match(/([1-6])\s*coc\s*([1-3])/)))o.tien=m[1]+' cọc '+m[2];else if((m=ck.match(/coc\s*([1-3])\s*dong\s*([1-6])/)))o.tien=m[2]+' cọc '+m[1];
  // ngày vào
  var vs=String(o.vaoR||'');if(!vs){var sv=tu.filter(function(s){return /v[aà]o|nh[aậ]n nh[aà]|tr[oố]ng/i.test(s)})[0];vs=sv||''}
  if((m=vs.match(/(\d{1,2})\s*\/\s*(\d{1,2})(?:\s*\/\s*(\d{2,4}))?/))){var d=new Date(),y=m[3]?(+m[3]<100?2000+ +m[3]:+m[3]):(+m[2]<d.getMonth()?d.getFullYear()+1:d.getFullYear());o.vao=('0'+m[1]).slice(-2)+'/'+('0'+m[2]).slice(-2)+'/'+y}
  else o.vao='Vào luôn';
  // tên chủ: chữ còn lại cạnh mã căn / SĐT; "H" cuối tên = nguồn Hưng
  if(!o.ten)tu.filter(function(s){return (o.maGoc&&s.indexOf(o.maGoc)>=0)||/(?:\+?84|0)(?:[\s.]?\d){9}/.test(s)}).forEach(function(sg){if(o.ten)return;
    var r=sg.replace(o.maGoc||'@@','').replace(/(?:\+?84|0)(?:[\s.]?\d){9}/,'').replace(/^\s*(?:sola|imper(?:ia)?|lumi[eè]re?|lumi|mas(?:teri)?)\s+/i,'').replace(/(?:^|\s)(?:chủ nhà|chủ|cn|sđt|sdt|mã căn|căn|can|mã)(?=\s|:|$)\s*:?/gi,' ').replace(/[,.:]+/g,' ');
    r=hoa(r).replace(/^(?:anh|chị|chi|cô|a|c|e|em|A|C)\s+(?=\S)/,'');if(!/\d/.test(r)&&r.split(' ').length<=5)o.ten=r});
  if(o.ten&&/\sH$/.test(o.ten)){o.ten=o.ten.replace(/\s+H$/,'');if(!o.nguon)o.nguon='H'}
  if(o.nguon&&/^h$/i.test(hoa(o.nguon)))o.nguon='Hưng';
  if(o.phi){var pk=bd(o.phi);o.phi=(m=pk.match(/^(\d+(?:[.,]\d+)?)\s*(?:th|thang)\b/))?m[1]+'th':hoa(o.phi)}
  if(o.nguon)o.nguon=hoa(o.nguon).replace(/^./,function(c){return c.toUpperCase()});if(o.ten)o.ten=hoa(o.ten);
  return o}
