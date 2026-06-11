function MemberCard(props) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      borderRadius: "10px",
      width: "200px"
    }}>
      <h3>{props.name}</h3>
      <p><strong>Role:</strong> {props.role}</p>
      <p><strong>Skills:</strong> {props.skills.join(", ")}</p>
    </div>
  );
}

export default MemberCard;