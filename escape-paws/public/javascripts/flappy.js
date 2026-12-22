"use strict"

let move_speed = 3, gravity = 0.3;
let chat = document.querySelector('.chat');
let img = document.getElementById('chat_1');

let chat_props = chat.getBoundingClientRect();
document.getElementById("btncont").classList.add("hidden")

let background = document.querySelector('.background').getBoundingClientRect();
let valeur_score = document.querySelector('.valeur_score');
let message = document.querySelector('.message');
let titre_score = document.querySelector('.titre_score');

let game_state = 'Start';
let chat_dy = 0;

img.style.display = 'none';
message.classList.add('messageStyle');

/* START + RESTART */
document.addEventListener('keydown', (e) => {
    if (e.key == 'Enter' && game_state != 'Play') {
        document.querySelectorAll('.pipe_sprite').forEach((e) => {
            e.remove();
        });
        img.style.display = 'block';
        chat.style.top = '40vh';
        game_state = 'Play';
        message.innerHTML = '';
        titre_score.innerHTML = 'Score : ';
        valeur_score.innerHTML = '0';
        chat_dy = 0;
        message.classList.remove('messageStyle');
        play();
    }

    /* SAUT */
    if ((e.key == 'ArrowUp' || e.key == ' ') && game_state == 'Play') {
        chat_dy = -5.6;
    }
});

function play() {

    function move() {
        if (game_state != 'Play')
            return;

        let pipe_sprite = document.querySelectorAll('.pipe_sprite');
        pipe_sprite.forEach((element) => {
            let pipe_sprite_props = element.getBoundingClientRect();
            chat_props = chat.getBoundingClientRect();

            if (pipe_sprite_props.right <= 0) {
                element.remove();
            } else {

                /* COLLISION */
                if (
                    chat_props.left < pipe_sprite_props.left + pipe_sprite_props.width &&
                    chat_props.left + chat_props.width > pipe_sprite_props.left &&
                    chat_props.top < pipe_sprite_props.top + pipe_sprite_props.height &&
                    chat_props.top + chat_props.height > pipe_sprite_props.top
                ) {
                    game_state = 'End';
                    message.innerHTML = 'Game Over'.fontcolor('red') +
                        '<br>Press Enter pour réessayer';
                    message.classList.add('messageStyle');
                    img.style.display = 'none';
                    return;
                }

                /* SCORE */
                if (
                    pipe_sprite_props.right < chat_props.left &&
                    pipe_sprite_props.right + move_speed >= chat_props.left &&
                    element.increase_score == '1'
                ) {
                    let score = Number(valeur_score.innerHTML) + 1;
                    valeur_score.innerHTML = score;
                    element.increase_score = '0';

                    // definition du score de victoire
                    if (score >= 2) {
                        game_state = 'End';
                        message.innerHTML = `
                            <strong> Bravo! T'as réussi!! </strong><br><br>
                        `;
                        document.getElementById("btncont").classList.remove("hidden")
                        document.getElementById("btncont").addEventListener("click",()=>{
                    window.location.href = "porte_fin"
                     })
                        message.classList.add('messageStyle');
                        img.style.display = 'none';
                        return;
                    }
                }

                element.style.left = pipe_sprite_props.left - move_speed + 'px';
            }
        });

        requestAnimationFrame(move);
    }
    requestAnimationFrame(move);

    function apply_gravity() {
        if (game_state != 'Play')
            return;

        chat_dy = chat_dy + gravity;

        if (chat_props.top <= 0 || chat_props.bottom >= background.bottom) {
            game_state = 'End';
            message.style.left = '28vw';
            window.location.reload();
            message.classList.remove('messageStyle');
            return;
        }

        chat.style.top = chat_props.top + chat_dy + 'px';
        chat_props = chat.getBoundingClientRect();
        requestAnimationFrame(apply_gravity);
    }
    requestAnimationFrame(apply_gravity);

    let pipe_separation = 0;
    let pipe_gap = 35;

    function create_pipe() {
        if (game_state != 'Play')
            return;

        if (pipe_separation > 115) {
            pipe_separation = 0;

            let pipe_posi = Math.floor(Math.random() * 43) + 8;

            let pipe_sprite_inv = document.createElement('div');
            pipe_sprite_inv.className = 'pipe_sprite inv';
            pipe_sprite_inv.style.top = pipe_posi - 70 + 'vh';
            pipe_sprite_inv.style.left = '100vw';

            document.body.appendChild(pipe_sprite_inv);

            let pipe_sprite = document.createElement('div');
            pipe_sprite.className = 'pipe_sprite';
            pipe_sprite.style.top = pipe_posi + pipe_gap + 'vh';
            pipe_sprite.style.left = '100vw';
            pipe_sprite.increase_score = '1';

            document.body.appendChild(pipe_sprite);
        }

        pipe_separation++;
        requestAnimationFrame(create_pipe);
    }
    requestAnimationFrame(create_pipe);
}
