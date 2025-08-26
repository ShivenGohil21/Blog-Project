import { useEffect, useState } from "react";
import { useHistory, useParams } from "react-router-dom";
import "./write.css";
import { createBlog, getBlogById, updateBlog } from "../../api/client";

export default function Write() {
  const history = useHistory();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    if (isEdit) {
      getBlogById(id)
        .then((data) => {
          if (!isMounted) return;
          setTitle(data.title || "");
          setContent(data.content || "");
          setCategory(data.category || "");
          setTags(Array.isArray(data.tags) ? data.tags.join(", ") : data.tags || "");
          if (data.image) setPreviewUrl(data.image);
        })
        .catch((err) => {
          if (isMounted) setError(err.message || "Failed to load post for editing");
        });
    }
    return () => {
      isMounted = false;
    };
  }, [id, isEdit]);

  const onSelectFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setImageFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const formData = new FormData();
      if (title) formData.append("title", title);
      if (content) formData.append("content", content);
      if (category) formData.append("category", category);
      if (tags) formData.append("tags", tags);
      if (imageFile) formData.append("image", imageFile);

      const result = isEdit
        ? await updateBlog(id, formData)
        : await createBlog(formData);
      const newId = result && (result._id || id);
      if (newId) history.push(`/read/${newId}`);
    } catch (err) {
      setError(err.message || "Failed to submit post");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="write">
      {previewUrl && (
        <img className="writeImg" src={previewUrl} alt="preview" />
      )}
      <form className="writeForm" onSubmit={onSubmit}>
        <div className="writeFormGroup">
          <label htmlFor="fileInput">
            <i className="writeIcon fas fa-plus"></i>
          </label>
          <input id="fileInput" type="file" accept="image/*" style={{ display: "none" }} onChange={onSelectFile} />
          <input
            className="writeInput"
            placeholder="Title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus={true}
          />
        </div>
        <div className="writeFormGroup">
          <input
            className="writeInput"
            placeholder="Category (optional)"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>
        <div className="writeFormGroup">
          <input
            className="writeInput"
            placeholder="Tags comma separated (optional)"
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </div>
        <div className="writeFormGroup">
          <textarea
            className="writeInput writeText"
            placeholder="Tell your story..."
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
        {error && <div style={{ color: "red", marginBottom: 12 }}>{error}</div>}
        <button className="writeSubmit" type="submit" disabled={submitting}>
          {submitting ? (isEdit ? "Updating..." : "Publishing...") : isEdit ? "Update" : "Publish"}
        </button>
      </form>
    </div>
  );
}
