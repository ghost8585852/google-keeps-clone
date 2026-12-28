import React, { useEffect, useRef, useState } from "react";
import "./styles/note.css";
import "./styles/Background.css";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseIcon from "@mui/icons-material/Close";
import ColorLensIcon from "@mui/icons-material/ColorLens";
import EditIcon from "@mui/icons-material/Edit";
import ArchiveIcon from "@mui/icons-material/Archive";
import SendIcon from "@mui/icons-material/Send";
import Markdown from "react-markdown";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { backgroundimages } from "./backgroundimages.js";
import UnarchiveIcon from "@mui/icons-material/Unarchive";
import { API_URL } from "../fileurl/Url.js";

function PinIcon({ pinned }) {
  return <svg className="pin-icon" viewBox="0 0 24 24" aria-hidden="true">
    {pinned ? <path fill="currentColor" d="M16 9V4l1-1V2H7v1l1 1v5l-2 2v2h5v8h2v-8h5v-2l-2-2Z" /> :
      <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M16 9V4l1-1V2H7v1l1 1v5l-2 2v2h5v8h2v-8h5v-2l-2-2Z" />}
  </svg>;
}

function Note(props) {
  const noteRef = useRef(null);
  const [outerDivHeight, setOuterDivHeight] = useState(null);
  const [visibilitycheck, changeVisibility] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 700);
  const [activeTab, setActiveTab] = useState("note");
  const [summary, setSummary] = useState("");
  const [summaryError, setSummaryError] = useState("");
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [isAsking, setIsAsking] = useState(false);
  const isActive = props.oncheckid === props.id;

  useEffect(() => {
    const checkScreenSize = () => setIsSmallScreen(window.innerWidth < 700);
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // useEffect(() => {
  //   if (!isActive) return;
  //   setActiveTab("note");
  //   if (!summary && !isSummarizing) generateSummary();
  // }, [isActive]);

  async function generateSummary() {
    setIsSummarizing(true);
    setSummaryError("");
    try {
      const response = await axios.post(`${API_URL}/api/notes/${props.id}/ai`, { action: "summary" }, { withCredentials: true });
      setSummary(response.data.text);
    } catch (error) {
      setSummaryError(error.response?.data?.error || "Could not create a summary right now.");
    } finally {
      setIsSummarizing(false);
    }
  }

  async function askAboutSummary(event) {
    event.preventDefault();
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion || isAsking) return;
    setMessages((current) => [...current, { role: "user", text: trimmedQuestion }]);
    setQuestion("");
    setIsAsking(true);
    try {
      const response = await axios.post(`${API_URL}/api/notes/${props.id}/ai`, {
        action: "question", question: trimmedQuestion, summary,
      }, { withCredentials: true });
      setMessages((current) => [...current, { role: "assistant", text: response.data.text }]);
    } catch (error) {
      setMessages((current) => [...current, { role: "assistant", text: error.response?.data?.error || "I could not answer that right now." }]);
    } finally {
      setIsAsking(false);
    }
  }

  function heightcheck() {
    const height = noteRef.current?.offsetHeight;
    if (height) setOuterDivHeight(height);
  }

  return <>
    <AnimatePresence>
      {isActive && <motion.div
        key={`overlay-${props.id}`}
        className="active-note-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.12, ease: "easeOut" }}
        onClick={(event) => { event.stopPropagation(); props.divclose(); }}
      />}
      {isActive && <motion.button
        key={`close-${props.id}`}
        type="button"
        className="active-note-close"
        aria-label="Close note"
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.82 }}
        transition={{ duration: 0.11, ease: "easeOut" }}
        onClick={(event) => { event.stopPropagation(); props.divclose(); }}
      ><CloseIcon /></motion.button>}
    </AnimatePresence>
    <div style={{ height: isActive && outerDivHeight ? `${outerDivHeight}px` : undefined, marginBottom: isActive ? "15px" : undefined }}>
      <motion.div
        ref={noteRef}
        className={!isActive ? "notes-container" : "active-note"}
        layout={!isSmallScreen}
        transition={{
          layout: { type: "spring", stiffness: 1100, damping: 50, mass: 0.8 },
        }}
        onMouseEnter={() => changeVisibility(true)} onMouseLeave={() => changeVisibility(false)} id={props.id}
        onClick={(event) => { if (!isActive) { heightcheck(); props.divstyle(event); } }}
        style={{ backgroundColor: props.notebackcolor || "", border: props.selectState ? "1px solid red" : "1px solid rgba(252, 252, 252, 0.02)" }}>
        <div className="note-visual-content">
          {props.selectedimage !== null && <img className="note-image" fetchPriority="high" src={backgroundimages[props.selectedimage]} alt="" />}
          <div className="inside-notes-container" id={props.id}>
            <div className="top" id={props.id}><h1 className="Note-heading" id={props.id}>{props.title}</h1></div>
            {isActive && <div className="note-tabs" role="tablist" aria-label="Note views">
              <button className={activeTab === "note" ? "active" : ""} onClick={(event) => { event.stopPropagation(); setActiveTab("note"); }}>Note</button>
              <button className={activeTab === "summary" ? "active" : ""} onClick={(event) => { event.stopPropagation(); setActiveTab("summary"); }}>AI Summary</button>
            </div>}
            {isActive && activeTab === "summary" ? <section className="summary-panel" onClick={(event) => event.stopPropagation()}>
              <div className="summary-heading"><div><span>✦</span><h2>AI summary</h2></div><button onClick={generateSummary} disabled={isSummarizing}>{isSummarizing ? "Summarizing…" : "Generate"}</button></div>
              {isSummarizing ? <p className="ai-status">Reading your note and finding the key points…</p> : summaryError ? <div className="ai-error"><p>{summaryError}</p><button onClick={generateSummary}>Try again</button></div> : <div className="summary-copy"><Markdown>{summary || "No summary yet."}</Markdown></div>}
              <div className="summary-chat"><div className="chat-title"><span>Ask about this note</span><small>Answers stay grounded in this note</small></div>
                <div className="chat-history" aria-live="polite">{messages.length === 0 ? <p className="chat-empty">Try “What are the action items?” or ask anything in the summary.</p> : messages.map((message, index) => <div className={`chat-message ${message.role}`} key={index}>{message.text}</div>)}{isAsking && <div className="chat-message assistant">Thinking…</div>}</div>
                <form className="chat-composer" onSubmit={askAboutSummary}><input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask a question…" aria-label="Ask about this note" disabled={isAsking} /><button type="submit" aria-label="Send question" disabled={!question.trim() || isAsking}><SendIcon /></button></form>
              </div>
            </section> : <div className="bottom" style={isActive ? { overflowY: "auto" } : { overflow: "" }} id={props.id}><Markdown>{isActive ? props.message : props.message.slice(0, 300)}</Markdown></div>}            <button className="pin-button" aria-label={props.ispinned ? "Unpin note" : "Pin note"} onClick={(event) => { event.stopPropagation(); props.pin(props.id); }} style={{ display: props.DeletedState ? "none" : "" }}><PinIcon pinned={props.ispinned} /></button>
          </div>
          <div className="note-buttons-grid" id={props.id} style={{ opacity: isActive || visibilitycheck ? 1 : 0 }}>
            <button className="Delete-button button-style" style={{ display: props.del ? "none" : "" }} onClick={(event) => { event.stopPropagation(); props.onDelete(props.id); props.divclose(); }}><DeleteIcon /></button>
            <button className="Edit-button button-style" style={{ display: props.del ? "none" : "" }} onClick={(event) => { event.stopPropagation(); props.updatebutton(props.id); }}><EditIcon /></button>
            <button className="note-color button-style" id={props.id} style={{ display: props.del ? "none" : "" }} onClick={(event) => { event.stopPropagation(); props.colorbarCheck(props.id, event); }}><ColorLensIcon /></button>
            <button className="achieve button-style" onClick={(event) => { event.stopPropagation(); props.archive(props.id); }}>{props.archived ? <UnarchiveIcon /> : <ArchiveIcon />}</button>
            {isActive && <button className="closepreviewpage button-style mobile-note-close" onClick={(event) => { event.stopPropagation(); props.divclose(); }}><CloseIcon /></button>}
          </div>
        </div>
        <input id={props.id} onChange={props.selectNote} onClick={(event) => event.stopPropagation()} type="checkbox" className="select-div" style={{ display: props.show ? "" : "none" }} checked={props.selectState || false} />
      </motion.div>
    </div>
  </>;
}
export default React.memo(Note);
