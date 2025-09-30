const UserCard = ({ profile, name, description }) => {
  return (
    <article className="w-[200px] shadow1 p-2 rounded-xl flex flex-col gap-1">
      <img src={profile} alt="" className="rounded-xl object-cover" />
      <h2 className="text-gray-900 text-[15px]">{name}</h2>
      <p className="text-gray-500 ">{description}</p>
    </article>
  );
};

export default UserCard;
