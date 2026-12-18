import './style.scss';
import logo from './logo.png';
import dayjs from 'dayjs';

document.getElementById('app').innerHTML = `
  <p>${dayjs().format('DD.MM.YYYY')}</p>
  <img src="${logo}" alt="logo" />
`;