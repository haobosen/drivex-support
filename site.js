'use strict';

const copyButton = document.querySelector('[data-copy-email]');
const copyStatus = document.querySelector('[data-copy-status]');
if (copyButton && copyStatus) {
  let clearStatus;
  copyButton.addEventListener('click', async () => {
    clearTimeout(clearStatus);
    try {
      await navigator.clipboard.writeText('ss9312@foxmail.com');
      copyStatus.textContent = '邮箱已复制';
    } catch (_) {
      copyStatus.textContent = '请手动复制上方邮箱，或点击“发送邮件”';
    }
    clearStatus = setTimeout(() => { copyStatus.textContent = ''; }, 4500);
  });
}
