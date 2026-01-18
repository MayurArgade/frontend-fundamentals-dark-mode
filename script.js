let Dark = false;
       document.getElementById('toggle').onclick = function() {
        if (!Dark) {
        document.body.style.backgroundColor = '#0B1215'; 
        document.body.style.color = '#E0E1DD';   
        document.querySelector('nav').style.backgroundColor = '#10171a';
        document.querySelector('footer').style.backgroundColor = '#10171a';
        document.querySelector('aside').style.backgroundColor = '#1a2226';
        toggle.innerText = "Switch to Light Mode";     
        Dark = true;

        } else {
            document.body.style.backgroundColor = '#003459';
            document.body.style.color = "#FFFFFF";
            document.querySelector('nav').style.backgroundColor = '#007EA7';
            document.querySelector('footer').style.backgroundColor = '#007EA7';
            document.querySelector('aside').style.backgroundColor = '#00A8E8';
            toggle.innerText = "Switch to Dark Mode";
            Dark = false;
        }

       }