const body = document.querySelector(`body`);
const header = document.querySelector(`header`);
const h1 = document.querySelector(`h1`);
const navigationBtns = document.querySelectorAll(`.nav__button`);
const section = document.querySelector(`section`);
const cards = document.querySelectorAll(`article`);
const images = section.querySelectorAll(`img`);
const remove = document.querySelectorAll(`.remove`);
const mode = document.querySelector(`.mode`);

////////////////////////////////////////////////
"use strict";

import items from './data.json' with {type: 'json'};

items.forEach(elem => {
    images.forEach(img => {
        if (img.alt === elem.name) {
            const imgLink = elem.logo.split(`/`).slice(2).join(`/`);
            img.src = imgLink;
        };
    })
})

//////////////////////////////////////////////////

mode.addEventListener(`click`, () => {
    body.classList.toggle(`bodyColor`);
    header.classList.toggle(`itemsColor`);
    h1.classList.toggle(`h1Dark`);
    mode.classList.toggle(`newMode`);
    cards.forEach(card => {
        card.classList.toggle(`itemsColor`);
        card.querySelector(`button`).classList.toggle(`articleButton`);
    })
    navigationBtns.forEach(btn => {
        btn.classList.toggle(`changedButtons`);
        if (btn.className.includes(`active`)) {
            btn.classList.toggle(`changedActive`);
        }
    })
})

remove.forEach(btn => {
    btn.addEventListener(`click`, () => {
        const btnContainer = btn.parentElement.parentElement;
        btnContainer.style.display = `none`;
    })
})

images.forEach(img => {
    img.addEventListener(`click`, () => {
        console.log(img.parentElement.parentElement.querySelector(`input`).checked);
    })
})

navigationBtns.forEach(btn => {
    btn.addEventListener(`click`, () => {
        const btnName = btn.textContent;

        navigationBtns.forEach(navBtn => {
            navBtn.classList.remove('active');
            navBtn.classList.remove('changedActive')
        });
        const itemClass = mode.getAttribute(`class`);
        if (itemClass.includes(`newMode`)) {
            btn.classList.add(`changedActive`);
        } else {
            btn.classList.add(`active`);
        }

        cards.forEach(card => {
            const checkbox = card.querySelector('input[type="checkbox"]');
            const checked = checkbox.checked;

            if (btnName === 'All') {
                card.style.display = 'flex';
            } else if (btnName === 'Active') {
                card.style.display = checked ? 'flex' : 'none';
            } else if (btnName === 'Inactive') {
                card.style.display = !checked ? 'flex' : 'none';
            } else {
                card.style.display = 'flex';
            }
        });
    })
})