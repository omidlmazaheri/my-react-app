function Profile() {
    const name = "امید لک";
    const job = " برنامه نویس";
    const city = "کرج";
  
    return (
      <section>
        <h2>اطلاعات من</h2>
  
        <p>
          <strong>نام:</strong> {name}
        </p>
  
        <p>
          <strong>شغل:</strong> {job}
        </p>
  
        <p>
          <strong>شهر:</strong> {city}
        </p>
      </section>
    );
  }
  
  export default Profile;