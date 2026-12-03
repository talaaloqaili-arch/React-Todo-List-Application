function WelcomeCard(props) {
  return (
    <div>
      <p>Name: {props.firstName}</p>
      <button onClick={() => props.onFamilyName('Al-Oqaili')}>
        Show Family Name
      </button>
    </div>
  )
}

export default WelcomeCard