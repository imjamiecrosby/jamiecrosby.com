
import LazyLoad from "vanilla-lazyload";
import fslightbox from "fslightbox";
import emailjs from '@emailjs/browser';
import Sticky from 'sticky-js';
import lottie from 'lottie-web';


if (window.location.pathname=='/') {


    // Contact dialog (native <dialog>: Escape, focus handling and inert background come built in)

    const dialog = document.getElementById('contact-dialog');
    const trigger = document.querySelector('.md-trigger');
    const close = dialog.querySelector('.md-close');

    trigger.addEventListener('click', () => {
        dialog.showModal();
    });

    close.addEventListener('click', () => dialog.close());

    // Clicking the backdrop (outside the dialog box) closes it
    dialog.addEventListener('click', (ev) => {
        if (ev.target === dialog) dialog.close();
    });



    // Form

    emailjs.init("Yuql5RNtZIYVmFhGz");

    const form = document.getElementById('contact_form');
    const submitButton = form.querySelector('button[type="submit"]');
    const message = document.getElementById('message');

    function setMessage(text, state) {
        message.textContent = text;
        message.dataset.state = state || '';
    }

    function processFormData(e) {
        e.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            setMessage('Please fill out all the fields.', 'error');
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = 'Sending…';
        setMessage('', '');

        emailjs.sendForm('service_luspkml', 'template_hgzch5j', form)
            .then(() => {
                form.reset();
                setMessage("Thanks! I'll get back to you within a day or two.", 'success');
            }, (error) => {
                console.error('Contact form failed to send', error);
                setMessage('Sorry, that didn\'t send. Please try again, or email me at imjamiecrosby@gmail.com.', 'error');
            })
            .finally(() => {
                submitButton.disabled = false;
                submitButton.textContent = 'Send';
            });
    }
    form.addEventListener('submit', processFormData);



    // Sticky Titles

    var sticky = new Sticky('[data-sticky]');



    // Lottie

    lottie.loadAnimation({
        container: document.getElementById('lottie-container'), 
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: 'files/benchmarks.json',
        scaleMode: 'noScale',
        
    });

}

var lightbox = new FsLightbox();



// Videos: load and play only while on screen; never autoplay for reduced-motion users

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const inviewVideos = document.querySelectorAll('video.inview-video');

if (reduceMotion.matches) {
    inviewVideos.forEach((video) => { video.controls = true; });
} else if ('IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.play().catch(() => {});
            } else {
                entry.target.pause();
            }
        });
    }, { threshold: 0.25 });
    inviewVideos.forEach((video) => videoObserver.observe(video));
}



// Lazy Loader

var lazyLoadInstance = new LazyLoad({
    use_native: true
});



// Scroll to Top

function fadeOut(el){
    el.style.opacity = 1;

    (function fade() {
        if ((el.style.opacity -= .1) < 0) {
            el.style.display = "none";
        } else {
            requestAnimationFrame(fade);
        }
    })();
};

function fadeIn(el, display){
    el.style.opacity = 0;
    el.style.display = display || "block";

    (function fade() {
        var val = parseFloat(el.style.opacity);
        if (!((val += .1) > 1)) {
            el.style.opacity = val;
            requestAnimationFrame(fade);
        }
    })();
};

document.addEventListener("scroll", handleScroll);
var scrollToTopBtn = document.querySelector(".scroll-to-top");

function handleScroll() {
    var scrollableHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var GOLDEN_RATIO = 0.5;

    if ((document.documentElement.scrollTop / scrollableHeight ) > GOLDEN_RATIO) {
        fadeIn(scrollToTopBtn)

    } else {
        fadeOut(scrollToTopBtn)
    }
}

scrollToTopBtn.addEventListener("click", scrollToTop);

function scrollToTop() {
    window.scrollTo({
    top: 0,
    behavior: "smooth"
    });
}











 