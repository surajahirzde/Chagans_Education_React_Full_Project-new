import React, { useRef, useState } from "react";
import { useData } from "../utils/context.jsx";
import { Btn, FormMessage, useForm } from "./UI.jsx";

async function preparePhoto(file) {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 8 * 1024 * 1024)
    throw Error("Choose a PNG, JPG or WebP image up to 8 MB.");
  const image = await createImageBitmap(file).catch(() => null);
  if (!image) throw Error("Unable to read this photo. Choose another image.");
  try {
    const canvas = document.createElement("canvas");
    const size = Math.min(image.width, image.height);
    canvas.width = canvas.height = Math.min(384, size);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, (image.width - size) / 2, (image.height - size) / 2,
      size, size, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.86);
  } finally {
    image.close();
  }
}

function details(user) {
  const { name, phone, city, avatar } = user;
  return { name, phone: phone || "", city: city || "", avatar: avatar || "" };
}

export default function ProfileEditor() {
  const { user, setUser, catalog } = useData();
  const [draft, setDraft] = useState(() => details(user));
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const picker = useRef(null);
  const form = useForm();
  const changed = Object.keys(draft).some(key => draft[key] !== (user[key] || ""));
  const busy = processing || form.busy;
  function update(key, value) {
    form.setMessage("");
    setError("");
    setDraft(old => ({ ...old, [key]: value }));
  }
  async function selectPhoto(event) {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    setProcessing(true);
    form.setMessage("");
    try {
      update("avatar", await preparePhoto(file));
    } catch (e) {
      setError(e.message);
    } finally {
      setProcessing(false);
    }
  }
  async function submit(event) {
    event.preventDefault();
    if (!changed || busy) return;
    setError("");
    const result = await form.submit("/api/profile", draft);
    if (result) {
      setUser(result.user);
      setDraft(details(result.user));
    }
  }
  return (
    <form className="panel profile-editor" onSubmit={submit}>
      <h2>Edit profile</h2>
      <fieldset disabled={busy}>
        <div className="profile-photo">
          <div className="avatar-preview">
            {draft.avatar ? <img src={draft.avatar} alt="Profile preview" /> : (draft.name.trim()[0] || user.name[0]).toUpperCase()}
          </div>
          <div>
            <input hidden ref={picker} type="file" accept="image/jpeg,image/png,image/webp" onChange={selectPhoto} aria-label="Choose profile photo" />
            <Btn type="button" variant="secondary small" onClick={() => picker.current.click()}>
              {processing ? "Preparing..." : draft.avatar ? "Change photo" : "Upload photo"}
            </Btn>
            {draft.avatar && <button type="button" className="text-link" onClick={() => update("avatar", "")}>Remove</button>}
            <p>JPG, PNG or WebP up to 8 MB. Photos are cropped to a square.</p>
          </div>
        </div>
        <div className="profile-fields">
          <label>Full name
            <input name="name" autoComplete="name" value={draft.name} required minLength={2} maxLength={100} onChange={e => update("name", e.target.value)} />
          </label>
          <label>Email address
            <input type="email" readOnly value={user.email} />
          </label>
          <label>Mobile number
            <input name="phone" type="tel" autoComplete="tel-national" inputMode="numeric" pattern="[0-9]{10}" title="Enter a 10-digit mobile number" value={draft.phone} required onChange={e => update("phone", e.target.value.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, ""))} />
            <small>Use this number to sign in after saving.</small>
          </label>
          <label>City
            <input name="city" autoComplete="address-level2" list="profile-cities" value={draft.city} maxLength={80} onChange={e => update("city", e.target.value)} placeholder="Choose or type your city" />
            <datalist id="profile-cities">{catalog.cities.map(city => <option key={city.id} value={city.name} />)}</datalist>
          </label>
        </div>
        <div className="profile-actions">
          <Btn disabled={!changed || busy}>{form.busy ? "Saving..." : "Save changes"}</Btn>
          <Btn type="button" variant="secondary" disabled={!changed && !error} onClick={() => {
            setDraft(details(user));
            setError("");
            form.setMessage("");
          }}>Cancel</Btn>
          {changed && !busy && <small>Unsaved changes</small>}
        </div>
      </fieldset>
      {error && <p role="alert" className="form-message error">{error}</p>}
      <div aria-live="polite"><FormMessage state={form} /></div>
    </form>
  );
}
