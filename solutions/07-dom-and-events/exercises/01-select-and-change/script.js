// 1
document.querySelector('#title').textContent = 'DOM Master 🧙';

// 2
document.querySelector('.intro').style.color = 'purple';

// 3
const items = document.querySelectorAll('.item');
items.forEach((item) => item.classList.add('highlight'));

// 4
const photo = document.querySelector('#photo');
photo.src = 'https://picsum.photos/400/300';
photo.alt = 'A random photo from Picsum';

// 5
const secret = document.querySelector('#vault').dataset.secret;
document.querySelector('#secret-message').textContent = secret;

// 6
document.querySelector('.spoiler').classList.add('hidden');

// 7
const link = document.querySelector('#docs-link');
link.href = 'https://developer.mozilla.org';
link.target = '_blank';
link.rel = 'noopener noreferrer';

// 8
console.log(`There are ${items.length} items`);
