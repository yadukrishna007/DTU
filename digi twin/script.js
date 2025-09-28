
    // Mobile menu behavior + accessibility
    (function(){
      const btn = document.getElementById('menuBtn');
      const panel = document.getElementById('mobilePanel');
      const closeBtn = document.getElementById('closePanel');

      function openPanel(){
        panel.classList.add('open');
        panel.setAttribute('aria-hidden','false');
        btn.setAttribute('aria-expanded','true');
        // trap focus (basic)
        panel.querySelector('a,button')?.focus();
      }
      function closePanel(){
        panel.classList.remove('open');
        panel.setAttribute('aria-hidden','true');
        btn.setAttribute('aria-expanded','false');
        btn.focus();
      }

      btn?.addEventListener('click',()=>{
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        if(expanded) closePanel(); else openPanel();
      });
      closeBtn?.addEventListener('click', closePanel);

      // close on ESC
      document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closePanel(); });

      // close on clicking outside panel
      document.addEventListener('click',(e)=>{
        if(!panel.contains(e.target) && !btn.contains(e.target) && panel.classList.contains('open')) closePanel();
      });
    })();