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
    profilePic: Blob | string;
    self: boolean;
}
interface Person{
    name: string; profilePic: Blob;
}
export type {IStuff, Timestamp,FirstMessageTimestamp, Message, Person};