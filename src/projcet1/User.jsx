import React from "react";
import UserCard from "./UserCard";
import p1 from "./asset/pic1.png";
import p2 from "./asset/pic2.png";
import p3 from "./asset/pic3.png";
import p4 from "./asset/pic4.png";
import p5 from "./asset/pic5.png";

const users = [
  {
    id: 1,
    profile: p1,
    name: "James",
    description: "I am a developer",
  },
  {
    id: 2,
    profile: p2,
    name: "John",
    description: "I am a Mobile Developer",
  },
  {
    id: 3,
    profile: p3,
    name: "Phann",
    description: "I am a Software developer",
  },
  {
    id: 4,
    profile: p4,
    name: "Raan",
    description: "I am a Back-end developer",
  },
  {
    id: 5,
    profile: p5,
    name: "Loya",
    description: "I am a Front-end developer",
  },
];

const User = () => {
  return (
    <div className="w-[70%] mx-auto grid grid-cols-5 mt-[100px]">
      {users.map((usr) => {
        return <UserCard {...usr} key={usr.id} />
      })}
    </div>
  );
};

export default User;
