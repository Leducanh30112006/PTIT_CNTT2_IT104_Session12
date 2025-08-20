export const FormatName = () => {
  const user = {
    firstName: "Le Duc Anh",
    lastName: "Duc Anh",
  };

  const formatName = (user: { firstName: string; lastName: string }) => {
    return `Họ và tên: ${user.firstName} ${user.lastName}`;
  };

  return <div>{formatName(user)}</div>;
};

export default FormatName;
