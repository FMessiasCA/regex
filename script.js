const CPF = document.getElementById('CPF');
const number = document.getElementById('number');

CPF.addEventListener('input', () => {
  let value = CPF.value;
  value = value.replace(/\D/g, '');
  value = value.slice(0, 11);


  if(value.length > 9) {
    value = value.replace(/(\d{3})(\d{3})(\d{3})(\d)/, '$1.$2.$3-$4')
  } else if (value.length > 6) {
    value = value.replace(/(\d{3})(\d{3})(\d)/, '$1.$2.$3')
  } else if (value.length > 3 ) {
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
  }

  /* value = value.replace(regex, '$1.$2.$3-$4'); */

  CPF.value = value;
});

number.oninput = () => {
  value = number.value;
  value = value.replace(/\D/g, '');
  value = value.slice(0, 11);

  if (value.length > 7) {
    value = value.replace(/(\d{2})(\d{5})(\d)/, '($1) $2-$3');
  } else if (value.length > 2) {
    value = value.replace(/(\d{2})(\d)/, '($1) $2');
  }

  number.value = value;
}