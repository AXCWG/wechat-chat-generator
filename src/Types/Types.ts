interface IStuff{
    loaded: boolean
}
interface Timestamp extends IStuff{
    first:boolean;
    time: string;
}
interface FirstMessageTimestamp extends IStuff{
    time: string
}
interface Message extends IStuff{
    message: string;
    sender: Person;
}
interface Person{
    name: string; profilePic: Blob | string; self: boolean
}
function loadImage(url:string) {
    return new Promise((resolve: (arg0: HTMLImageElement) => void, reject) => {
        const img = new Image();
        img.onload = () => resolve(img); // Resolve the promise when the image loads
        img.onerror = () => reject(new Error(`Failed to load image: ${url}`)); // Reject if an error occurs
        img.src = url; // Start loading the image
    });
}
export type {IStuff, Timestamp,FirstMessageTimestamp, Message, Person};

export {loadImage}