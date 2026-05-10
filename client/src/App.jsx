import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "./context/AuthContext";

function App() {
  const { user, login, logout } = useContext(AuthContext);

  const [isLogin, setIsLogin] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");
  const [darkMode, setDarkMode] = useState(true);

  const [users, setUsers] = useState([]);
  const [newPassword, setNewPassword] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [editName, setEditName] = useState(
    user?.name || ""
  );

  const theme = darkMode ? darkTheme : lightTheme;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    fetchUsers();
  }, [user]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(
       "https://authsphere-backend-fem4.onrender.com/api/auth/users"
      );

      console.log(res.data);

      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = isLogin
        ?"https://authsphere-backend-fem4.onrender.com/api/auth/login"
        : "https://authsphere-backend-fem4.onrender.com/api/auth/register";

      const res = await axios.post(url, formData);

      alert(res.data.message);

      login(res.data.user, res.data.token);

      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const handlePasswordChange = async () => {
  try {
    const response = await axios.put(
      "https://authsphere-backend-fem4.onrender.com/api/auth/change-password",
      {
        email: user.email,
        newPassword: newPassword,
      }
    );

    alert(response.data.message);

    setNewPassword("");

    logout();

    alert(
      "Please login again with new password"
    );
  } catch (error) {
    console.log(error);

    alert(
      error.response?.data?.message ||
        "Password update failed"
    );
  }
};

  const handleProfileUpdate = async () => {
    try {
      const res = await axios.put(
       "https://authsphere-backend-fem4.onrender.com/api/auth/update-profile",
        {
          email: user.email,
          name: editName,
        }
      );

      alert(res.data.message);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const handleDeleteAccount = async () => {
    try {
      const res = await axios.delete(
       "https://authsphere-backend-fem4.onrender.com/api/auth/delete-account",
        {
          data: {
            email: user.email,
          },
        }
      );

      alert(res.data.message);

      logout();
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return (
          <>
            <h1 style={welcomeText}>
              Welcome back, {user.name} 🚀
            </h1>

            <div style={cardContainer}>
              <div
                style={{
                  ...card,
                  background: theme.card,
                }}
              >
                <h2>Total Users</h2>

                <p style={analyticsText}>
                  {users.length}
                </p>
              </div>

              <div
                style={{
                  ...card,
                  background: theme.card,
                }}
              >
                <h2>Logged User</h2>

                <p style={analyticsText}>
                  {user.name}
                </p>
              </div>

              <div
                style={{
                  ...card,
                  background: theme.card,
                }}
              >
                <h2>Theme</h2>

                <p style={analyticsText}>
                  {darkMode
                    ? "Dark 🌙"
                    : "Light ☀️"}
                </p>
              </div>
            </div>

            <div
              style={{
                ...profileCard,
                background: theme.card,
              }}
            >
              <h2>Recent Users</h2>

              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={tableCell}>
                      Name
                    </th>

                    <th style={tableCell}>
                      Email
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {users.length > 0 ? (
                    users
                      .slice(0, 5)
                      .map((u) => (
                        <tr key={u._id}>
                          <td style={tableCell}>
                            {u.name}
                          </td>

                          <td style={tableCell}>
                            {u.email}
                          </td>
                        </tr>
                      ))
                  ) : (
                    <tr>
                      <td
                        style={
                          tableCell
                        }
                        colSpan="2"
                      >
                        No Users Found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        );

      case "Users":
        return (
          <div>
            <h1 style={welcomeText}>
              Users 👥
            </h1>

            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(
                  e.target.value
                )
              }
              style={{
                ...inputStyle,
                width: "300px",
                marginTop: "20px",
                marginBottom: "20px",
              }}
            />

            <div
              style={{
                ...profileCard,
                background: theme.card,
              }}
            >
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={tableCell}>
                      Name
                    </th>

                    <th style={tableCell}>
                      Email
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {users.length > 0 ? (
                    users
                      .filter((u) =>
                        u.name
                          .toLowerCase()
                          .includes(
                            searchTerm.toLowerCase()
                          )
                      )
                      .map((u) => (
                        <tr key={u._id}>
                          <td style={tableCell}>
                            {u.name}
                          </td>

                          <td style={tableCell}>
                            {u.email}
                          </td>
                        </tr>
                      ))
                  ) : (
                    <tr>
                      <td
                        style={
                          tableCell
                        }
                        colSpan="2"
                      >
                        No Users Found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );

      case "Profile":
        return (
          <div>
            <h1 style={welcomeText}>
              Profile 👤
            </h1>

            <div
              style={{
                ...profileCard,
                background: theme.card,
                maxWidth: "500px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection:
                    "column",
                  gap: "20px",
                }}
              >
                <div>
                  <label>
                    Email Address
                  </label>

                  <input
                    type="text"
                    value={user.email}
                    disabled
                    style={{
                      ...inputStyle,
                      width: "100%",
                      marginTop: "8px",
                    }}
                  />
                </div>

                <div>
                  <label>
                    Username
                  </label>

                  <input
                    type="text"
                    value={editName}
                    onChange={(e) =>
                      setEditName(
                        e.target.value
                      )
                    }
                    style={{
                      ...inputStyle,
                      width: "100%",
                      marginTop: "8px",
                    }}
                  />
                </div>

                <button
                  style={buttonStyle}
                  onClick={
                    handleProfileUpdate
                  }
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        );

      case "Settings":
        return (
          <div>
            <h1 style={welcomeText}>
              Settings ⚙️
            </h1>

            <div style={cardContainer}>
              <div
                style={{
                  ...card,
                  background: theme.card,
                }}
              >
                <h2>Theme</h2>

                <button
                  style={buttonStyle}
                  onClick={() =>
                    setDarkMode(
                      !darkMode
                    )
                  }
                >
                  Toggle Theme
                </button>
              </div>

              <div
                style={{
                  ...card,
                  background: theme.card,
                }}
              >
                <h2>
                  Change Password
                </h2>

                <input
                  type="password"
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) =>
                    setNewPassword(
                      e.target.value
                    )
                  }
                  style={inputStyle}
                />

                <br />
                <br />

                <button
                  style={buttonStyle}
                  onClick={
                    handlePasswordChange
                  }
                >
                  Update Password
                </button>
              </div>

              <div
                style={{
                  ...card,
                  background: theme.card,
                }}
              >
                <h2>
                  Delete Account
                </h2>

                <button
                  style={
                    logoutButton
                  }
                  onClick={
                    handleDeleteAccount
                  }
                >
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (user) {
    return (
      <div
        style={{
          ...dashboardContainer,
          background:
            theme.background,
          color: theme.text,
        }}
      >
        <div
          style={{
            ...sidebar,
            background:
              theme.sidebar,
          }}
        >
          <h2 style={logoStyle}>
            AuthSphere
          </h2>

          <div
            style={{
              ...menuItem,
              color: theme.text,
            }}
            onClick={() =>
              setActivePage(
                "Dashboard"
              )
            }
          >
            Dashboard
          </div>

          <div
            style={{
              ...menuItem,
              color: theme.text,
            }}
            onClick={() =>
              setActivePage(
                "Users"
              )
            }
          >
            Users
          </div>

          <div
            style={{
              ...menuItem,
              color: theme.text,
            }}
            onClick={() =>
              setActivePage(
                "Profile"
              )
            }
          >
            Profile
          </div>

          <div
            style={{
              ...menuItem,
              color: theme.text,
            }}
            onClick={() =>
              setActivePage(
                "Settings"
              )
            }
          >
            Settings
          </div>

          <button
            onClick={logout}
            style={logoutButton}
          >
            Logout
          </button>
        </div>

        <div style={mainContent}>
          {renderPage()}
        </div>
      </div>
    );
  }

  return (
    <div style={mainContainer}>
      <form
        onSubmit={handleSubmit}
        style={formStyle}
      >
        <h1 style={titleStyle}>
          AuthSphere
        </h1>

        {!isLogin && (
          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
            required
            style={inputStyle}
          />
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <button
          type="submit"
          style={buttonStyle}
        >
          {isLogin
            ? "Login"
            : "Register"}
        </button>

        <p
          onClick={() =>
            setIsLogin(!isLogin)
          }
          style={switchText}
        >
          {isLogin
            ? "Create account"
            : "Already have account?"}
        </p>
      </form>
    </div>
  );
}

const darkTheme = {
  background: "#020617",
  sidebar: "#0f172a",
  card: "rgba(255,255,255,0.05)",
  text: "white",
};

const lightTheme = {
  background: "#f1f5f9",
  sidebar: "#ffffff",
  card: "rgba(0,0,0,0.05)",
  text: "#020617",
};

const mainContainer = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#020617",
};

const formStyle = {
  width: "350px",
  padding: "40px",
  borderRadius: "20px",
  background:
    "rgba(255,255,255,0.08)",
  display: "flex",
  flexDirection: "column",
  gap: "18px",
};

const titleStyle = {
  color: "#fff",
  textAlign: "center",
};

const inputStyle = {
  padding: "14px",
  borderRadius: "12px",
  border: "none",
};

const buttonStyle = {
  padding: "14px",
  border: "none",
  borderRadius: "12px",
  background: "#00f7ff",
  cursor: "pointer",
};

const switchText = {
  color: "white",
  textAlign: "center",
  cursor: "pointer",
};

const dashboardContainer = {
  display: "flex",
  height: "100vh",
};

const sidebar = {
  width: "250px",
  padding: "30px 20px",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const logoStyle = {
  fontSize: "28px",
  fontWeight: "700",
  color: "#00f7ff",
};

const menuItem = {
  padding: "14px",
  borderRadius: "12px",
  background:
    "rgba(255,255,255,0.05)",
  cursor: "pointer",
  transition: "0.3s ease",
  fontWeight: "500",
  border:
    "1px solid rgba(255,255,255,0.08)",
};

const logoutButton = {
  padding: "14px",
  border: "none",
  borderRadius: "12px",
  background: "#ef4444",
  color: "white",
  cursor: "pointer",
};

const mainContent = {
  flex: 1,
  padding: "40px",
};

const welcomeText = {
  fontSize: "42px",
};

const analyticsText = {
  fontSize: "28px",
  fontWeight: "bold",
};

const cardContainer = {
  display: "flex",
  gap: "20px",
  marginTop: "20px",
};

const card = {
  flex: 1,
  padding: "30px",
  borderRadius: "20px",
  transition: "0.3s ease",
  cursor: "pointer",
  border:
    "1px solid rgba(255,255,255,0.08)",
};

const profileCard = {
  padding: "30px",
  borderRadius: "20px",
  marginTop: "20px",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "20px",
};

const tableCell = {
  padding: "14px",
  borderBottom:
    "1px solid rgba(255,255,255,0.1)",
  textAlign: "left",
};

export default App;