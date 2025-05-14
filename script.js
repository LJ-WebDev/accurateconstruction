window.onscroll = function () {
  scrollFunction();
};

function scrollFunction() {
  const headerMain = document.querySelectorAll('.header-main');
  const headerLogoImg = document.querySelectorAll('.header-main-logo img');

  // Check if the screen width is greater than 600px
  if (window.innerWidth > 600) {
    if (
      document.body.scrollTop > 100 ||
      document.documentElement.scrollTop > 100
    ) {
      headerMain.forEach((el) => {
        el.style.fontSize = '2.5rem';
        el.style.borderBottom = '10px solid var(--color-2)';
      });
      headerLogoImg.forEach((img) => {
        img.style.width = '300px';
      });
    } else {
      headerMain.forEach((el) => {
        el.style.fontSize = '3rem';
        el.style.borderBottom = '20px solid var(--color-2)';
      });
      headerLogoImg.forEach((img) => {
        img.style.width = '500px';
      });
    }
  }
  // If the screen width is less than 600px
  else {
    if (
      document.body.scrollTop > 100 ||
      document.documentElement.scrollTop > 100
    ) {
      headerMain.forEach((el) => {
        el.style.fontSize = '2.5rem';
        el.style.borderBottom = '10px solid var(--color-2)';
      });
      headerLogoImg.forEach((img) => {
        img.style.width = '250px';
      });
    } else {
      headerMain.forEach((el) => {
        el.style.fontSize = '3rem';
        el.style.borderBottom = '20px solid var(--color-2)';
      });
      headerLogoImg.forEach((img) => {
        img.style.width = '500px';
      });
    }
  }
}
