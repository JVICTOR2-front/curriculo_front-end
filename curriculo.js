
document.addEventListener('copy', () => {
  
    const aviso = document.createElement('div');
    aviso.innerText = "Copiado com sucesso! 👍";
    
   
    aviso.style.position = 'fixed';
    aviso.style.bottom = '20px';
    aviso.style.right = '20px';
    aviso.style.backgroundColor = '#00f2fe';
    aviso.style.color = '#000';
    aviso.style.padding = '10px 20px';
    aviso.style.borderRadius = '5px';
    aviso.style.fontWeight = 'bold';
    aviso.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
    
    document.body.appendChild(aviso);

    
    setTimeout(() => {
        aviso.remove();
    }, 2000);
});