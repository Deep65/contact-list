export const ContactCard = ({ contact }) => {
  let fullName = contact.first_name + " " + contact.last_name;

  return (
    <div className="flex mt-2  justify-center items-center">
      <img src={contact.avatar} className="rounded" />
      <div>
        {fullName}
        <div>{contact.mobile}</div>
      </div>
    </div>
  );
};
