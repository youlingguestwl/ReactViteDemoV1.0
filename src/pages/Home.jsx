function Home() {
  const userText = localStorage.getItem("user");
  const user = userText ? JSON.parse(userText) : null;

  return (
    <section className="home-page">
      <div className="hero glass">
        <p className="eyebrow">FastAPI + React</p >

        <h1>
          一个简单的用户注册
          <br />
          和登录前台页面
        </h1>

        {user ? (
          <p className="hero-text">
            你已经登录，当前用户是 <strong>{user.username}</strong>。
          </p >
        ) : (
          <p className="hero-text">
            这是项目首页。你可以点击右上角注册账号，然后登录。
            登录成功后，右上角会显示欢迎信息。
          </p >
        )}

        <div className="hero-cards">
          <div className="small-card">
            <span>后端</span>
            <strong>FastAPI</strong>
          </div>

          <div className="small-card">
            <span>前端</span>
            <strong>React</strong>
          </div>

          <div className="small-card">
            <span>数据库</span>
            <strong>MySQL</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
