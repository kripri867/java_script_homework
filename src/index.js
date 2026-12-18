import './style.scss';
import logo from './logo.png';
import dayjs from 'dayjs';

const appEl = document.getElementById('app');
if (appEl) {
  const dateEl = document.createElement('p');
  dateEl.textContent = dayjs().format('DD.MM.YYYY');
  appEl.appendChild(dateEl);

  const imgEl = document.createElement('img');
  imgEl.src = logo;
  imgEl.alt = 'Logo';
  imgEl.width = 160;
  appEl.appendChild(imgEl);
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = dayjs().format('YYYY');
}