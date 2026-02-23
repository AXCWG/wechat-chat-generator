interface IStuff{

}
interface Timestamp extends IStuff{

    time: string;
}
interface FirstMessageTimestamp extends IStuff{
    time: string
}
interface Message extends IStuff{
    message: string;
    sender: string;
    profilePic: Blob;
}
interface Person{
    name: string; profilePic: Blob;
}
export type {IStuff, Timestamp, Message, Person};