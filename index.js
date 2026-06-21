function yes(){
    let but = document.getElementById('but');
    let msg = document.getElementById('msg');
    let yes = document.getElementById('infoy');

    but.style.display = 'none';
    msg.style.display = 'none';
    yes.style.display = 'block';
}
function no(){
    let but = document.getElementById('but');
    let msg = document.getElementById('msg');
    let no = document.getElementById('infon');

    but.style.display = 'none';
    msg.style.display = 'none';
    no.style.display = 'block';
}
function back(){
    let but = document.getElementById('but');
    let msg = document.getElementById('msg');
    let no = document.getElementById('infon');
    let yes = document.getElementById('infoy');

    but.style.display = 'flex';
    msg.style.display = 'block';
    yes.style.display = 'none';
    no.style.display = 'none';
}