// Միանում ենք PeerJS-ի գլոբալ սերվերին
const peer = new Peer(undefined, {
    host: '0.peerjs.com',
    port: 443,
    secure: true
});

let myStream;

// 1. Ստանում ենք տեսախցիկը
navigator.mediaDevices.getUserMedia({
    video: true,
    audio: true
}).then(stream => {
    myStream = stream;
    addVideoStream(myVideo, stream);

    // 2. Պատասխանում ենք զանգերին
    peer.on('call', call => {
        call.answer(stream);
        const video = document.createElement('video');
        call.on('stream', userVideoStream => {
            addVideoStream(video, userVideoStream);
        });
    });
});

// 3. Ֆունկցիա՝ զանգելու համար (սա կապիր մի կոճակի հետ)
function connectToUser(userId) {
    const call = peer.call(userId, myStream);
    const video = document.createElement('video');
    call.on('stream', userVideoStream => {
        addVideoStream(video, userVideoStream);
    });
}
