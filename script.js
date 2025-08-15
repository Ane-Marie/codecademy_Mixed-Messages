//store all message components in object
const dataBase = {
    greeting: ['Hello!', 'Hi!', 'Hope you are well!'],
    presentation: ['Your card for today is:', 'The universe has picked:', 'Your card and message from the universe:'],
    reading: ['The Fool: "Release expectations, shed the baggage, and move forward!"', 
            'The Magician: "Go create something amazing, you\'ve got everything you need!"', 
            'The Empress: "Say "no" like you mean it, and remember that receiving is just as powerful as giving."',
            'The High Priestess: "You don\'t have to have it all figured out. You\'ve only got to commit to the journey."',
            'The Devil: "Own your shadows. Then choose differently."']
};

//this function randomly selects different message components and creates final tarot reading
const createMessage = () => {
    const message = [];
    for (key in dataBase) {
        let index = Math.floor(Math.random() * dataBase[key].length);
        if (key === 'greeting') {
            message.push(`${dataBase[key][index]} Please see you tarot reading bellow.`);
        }
        else if ( key === 'presentation') {
            message.push(`${dataBase[key][index]}`);
        }
        else if ( key === 'reading') {
            message.push(`${dataBase[key][index]} \n\nHave a nice day. Thank you.`);
        }
        else {
            return 'Something went wrong.'
        }
    }
    const finalMessage = message.join('\n');
    console.log(finalMessage);
};

createMessage();