import "./settings.css";
import { useEffect, useState } from "react";
import Sidebar from "../../components/sidebar/Sidebar";
import { getProfile, updateProfile } from "../../api/client";

export default function Settings() {
  const [name, setName] = useState("");
  const [aboutText, setAboutText] = useState("");
  const [aboutImageFile, setAboutImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getProfile()
      .then((user) => {
        setName(user?.name || "");
        setAboutText(user?.aboutText || "");
        if (user?.aboutImage) setPreviewUrl(user.aboutImage);
      })
      .catch(() => {});
  }, []);

  const onSelectFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setAboutImageFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const updated = await updateProfile({ name, aboutText, aboutImageFile });
      if (updated) {
        // persist minimal user data locally
        const stored = JSON.parse(localStorage.getItem("user") || "null");
        const newStored = stored ? { ...stored, name: updated.name } : updated;
        localStorage.setItem("user", JSON.stringify(newStored));
      }
    } catch (err) {
      setError(err.message || "Update failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="settings">
      <div className="settingsWrapper">
        <form className="settingsForm" onSubmit={onSubmit}>
          <label>Profile Picture</label>
          <div className="settingsPP">
            <img
              src={previewUrl || "https://via.placeholder.com/250x250?text=Profile"}
              alt="profile preview"
            />
            <label htmlFor="fileInput">
              <i className="settingsPPIcon far fa-user-circle"></i>{" "}
            </label>
            <input
              id="fileInput"
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              className="settingsPPInput"
              onChange={onSelectFile}
            />
          </div>
          <label>Name</label>
          <input type="text" placeholder="Your name" name="name" value={name} onChange={(e) => setName(e.target.value)} />
          <label>About me</label>
          <textarea
            placeholder="Tell something about yourself"
            value={aboutText}
            onChange={(e) => setAboutText(e.target.value)}
            rows={4}
            style={{ resize: "vertical" }}
          />
          {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}
          <button className="settingsSubmitButton" type="submit" disabled={submitting}>
            {submitting ? "Updating..." : "Update"}
          </button>
        </form>
      </div>
      <Sidebar />
    </div>
  );
}


