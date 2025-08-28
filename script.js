// get the data

let users = [
  {
    profilePic:
      'https://plus.unsplash.com/premium_photo-1688350808212-4e6908a03925?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    displayPic:
      'https://plus.unsplash.com/premium_photo-1732127043914-68657f382a97?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    pendingMessage: 4,
    location: 'Delhi, India',
    name: 'Harshita',
    age: 23,
    interests: [
      {
        icon: `<i class="ri-music-2-fill"></i>`,
        interest: 'music',
      },
      {
        icon: `<i class="ri-quill-pen-fill"></i>`,
        interest: 'writing',
      },
    ],
    bio: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Rem fugiat aliquid distinctio officiis aque repellat.',
    isFriend: null,
  },
  {
    profilePic:
      'https://plus.unsplash.com/premium_photo-1689629941068-d63f36e8bb8d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D',
    displayPic:
      'https://plus.unsplash.com/premium_photo-1731966051268-b891d5438fd0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D',
    pendingMessage: 4,
    location: 'Vopal, India',
    name: 'Shivangi',
    age: 26,
    interests: [
      {
        icon: `<i class="ri-music-2-fill"></i>`,
        interest: 'music',
      },
      {
        icon: `<i class="ri-quill-pen-fill"></i>`,
        interest: 'writing',
      },
    ],
    bio: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Rem fugiat aliquid distinctio officiis aque repellat.',
    isFriend: null,
  },
  {
    profilePic:
      'https://plus.unsplash.com/premium_photo-1661699523943-8d00165bd809?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM4fHx8ZW58MHx8fHx8',
    displayPic:
      'https://images.unsplash.com/photo-1512130494367-67029d038e2e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8',
    pendingMessage: 11,
    location: 'Delhi, India',
    name: 'Nishi',
    age: 26,
    interests: [
      {
        icon: `<i class="ri-music-2-fill"></i>`,
        interest: 'music',
      },
      {
        icon: `<i class="ri-quill-pen-fill"></i>`,
        interest: 'writing',
      },
    ],
    bio: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Rem fugiat aliquid distinctio officiis aque repellat.',
    isFriend: null,
  },
  {
    profilePic:
      'https://plus.unsplash.com/premium_photo-1661580432466-2c3d8e24e4c6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQ1fHx8ZW58MHx8fHx8',
    displayPic:
      'https://images.unsplash.com/photo-1656466527643-3483cfb3110b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIxfHx8ZW58MHx8fHx8',
    pendingMessage: 14,
    location: 'Bengalore, India',
    name: 'Avinya',
    age: 7,
    interests: [
      {
        icon: `<i class="ri-music-2-fill"></i>`,
        interest: 'music',
      },
      {
        icon: `<i class="ri-quill-pen-fill"></i>`,
        interest: 'writing',
      },
    ],
    bio: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Rem fugiat aliquid distinctio officiis aque repellat.',
    isFriend: null,
  },
];

function select(elem) {
  return document.querySelector(elem);
}

let curr = 0;
let isAnimating = false;
function setData(index) {
  select('.profileimg img').src = users[index].profilePic;
  select('.badge h5').textContent = users[index].pendingMessage;
  select('.location h3').textContent = users[index].location;
  select('.name h1:nth-child(1)').textContent = users[index].name;
  select('.name h1:nth-child(2)').textContent = users[index].age;

  var clutter = '';
  users[index].interests.forEach(function (interest) {
    clutter += `
    <div class="tag flex items-center bg-white/30 px-3 py-1 rounded-full gap-3">
              ${interest.icon}
              <h3 class="text-sm tracking-tight capitalize">${interest.interest}</h3>
            </div>
    `;
  });
  select('.tags').innerHTML = clutter;

  select('.bio p').textContent = users[index].bio;
}
(function setInitial() {
  select('.maincard img').src = users[curr].displayPic;
  select('.incomingcard img').src = users[curr + 1]?.displayPic;
  setData(curr);
  curr = 2;
})();
function imageChange() {
  if (!isAnimating) {
    isAnimating = true;

    let tl = gsap.timeline({
      onComplete: function () {
        isAnimating = false;
        let main = select('.maincard');
        let incoming = select('.incomingcard');

        incoming.classList.remove('z-[2]');
        incoming.classList.add('z-[3]');
        incoming.classList.remove('incomingcard');

        main.classList.remove('z-[3]');
        main.classList.add('z-[2]');
        gsap.set(main, {
          scale: 1,
          opacity: 1,
        });
        if (curr === users.length) curr = 0;

        select('.maincard img').src = users[curr].displayPic;

        curr++;
        main.classList.remove('maincard');
        incoming.classList.add('maincard');
        main.classList.add('incomingcard');
      },
    });
    tl.to(
      '.maincard',
      {
        scale: 1.1,
        opacity: 0,
        ease: Circ,
        duration: 0.9,
      },
      'a'
    ).from(
      '.incomingcard',
      {
        scale: 0.9,
        opacity: 0,
        ease: Circ,
        duration: 1.1,
      },
      'a'
    );
  }
}
let deny = select('.deny');
let accept = select('.accept');

deny.addEventListener('click', function () {
  imageChange();
  setData(curr - 1);
  gsap.from('.details .element', {
    y: '100%',
    stagger: 0.06,
    ease: Power4.easeInOut,
    duration: 1.5,
  });
});
accept.addEventListener('click', function () {
  imageChange();
  setData(curr - 1);
  gsap.from('.details .element', {
    y: '100%',
    stagger: 0.06,
    ease: Power4.easeInOut,
    duration: 1.5,
  });
});

(function containerCreator() {
  document.querySelectorAll('.element').forEach(function (element) {
    let div = document.createElement('div');
    div.classList.add(`${element.classList[1]}container`, 'overflow-hidden');
    div.appendChild(element);
    select('.details').appendChild(div);
  });
})();
