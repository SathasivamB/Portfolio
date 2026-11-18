import React, { useState } from 'react';
import { toast } from 'react-toastify';

const MessagesInbox = ({ messages, markMessageAsRead, deleteMessage }) => {
  const [selectedMessageId, setSelectedMessageId] = useState(messages.length > 0 ? messages[0].id : null);
  const selectedMessage = messages.find((m) => m.id === selectedMessageId) || (messages.length > 0 ? messages[0] : null);

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h3 style={{ fontSize: '20px', fontWeight: '800', margin: 0, color: '#111827' }}>
            Recruiter & Visitor Inbox
          </h3>
          <p style={{ fontSize: '13px', color: '#6b7280', margin: '4px 0 0 0' }}>
            Messages and inquiries submitted through your portfolio contact form.
          </p>
        </div>

        <span
          style={{
            fontSize: '12.5px',
            fontWeight: '600',
            padding: '6px 14px',
            borderRadius: '16px',
            background: unreadCount > 0 ? '#fee2e2' : '#f3f4f6',
            color: unreadCount > 0 ? '#dc2626' : '#4b5563'
          }}
        >
          {unreadCount > 0 ? `● ${unreadCount} Unread Message(s)` : 'All Messages Read'}
        </span>
      </div>

      {messages.length === 0 ? (
        <div style={{ padding: '60px 20px', textAlign: 'center', background: '#ffffff', borderRadius: '16px', border: '1.5px solid #e5e7eb' }}>
          <span style={{ fontSize: '36px', display: 'block', marginBottom: '10px' }}>✉️</span>
          <h4 style={{ fontSize: '18px', fontWeight: '700', color: '#111827', margin: 0 }}>Your Inbox is Empty</h4>
          <p style={{ fontSize: '13.5px', color: '#6b7280', marginTop: '6px' }}>
            When recruiters or collaborators submit your portfolio contact form, their inquiries will appear here.
          </p>
        </div>
      ) : (
        /* Modern Split-Pane Inbox */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', alignItems: 'start' }}>
          {/* Left: Message List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '600px', overflowY: 'auto' }}>
            {messages.map((msg) => {
              const isSelected = selectedMessage?.id === msg.id;
              return (
                <div
                  key={msg.id}
                  onClick={() => {
                    setSelectedMessageId(msg.id);
                    if (!msg.read) markMessageAsRead(msg.id);
                  }}
                  style={{
                    padding: '16px',
                    borderRadius: '14px',
                    border: isSelected ? '2px solid #7c3aed' : (msg.read ? '1.5px solid #e5e7eb' : '1.5px solid #c4b5fd'),
                    background: isSelected ? '#faf5ff' : (msg.read ? '#ffffff' : '#fdfaff'),
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    boxShadow: isSelected ? '0 2px 10px rgba(124, 58, 237, 0.1)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {!msg.read && (
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#7c3aed' }} />
                      )}
                      <strong style={{ fontSize: '14.5px', color: '#111827' }}>{msg.name}</strong>
                    </div>
                    <span style={{ fontSize: '11px', color: '#6b7280' }}>
                      {new Date(msg.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                    </span>
                  </div>

                  <p style={{ fontSize: '12.5px', color: '#6b7280', margin: '0 0 6px 0' }}>{msg.email}</p>
                  <p style={{ fontSize: '13px', color: '#374151', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {msg.message}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right: Message Detail Reader */}
          {selectedMessage && (
            <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1.5px solid #e5e7eb', boxShadow: '0 2px 10px rgba(0,0,0,0.03)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #f3f4f6', paddingBottom: '16px', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                  <h4 style={{ fontSize: '18px', fontWeight: '800', color: '#111827', margin: 0 }}>
                    {selectedMessage.name}
                  </h4>
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    style={{ fontSize: '13.5px', color: '#7c3aed', textDecoration: 'none', fontWeight: '500', display: 'inline-block', marginTop: '3px' }}
                  >
                    {selectedMessage.email} ↗
                  </a>
                  <p style={{ fontSize: '12px', color: '#6b7280', margin: '4px 0 0 0' }}>
                    Received: {new Date(selectedMessage.timestamp).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re:%20Portfolio%20Inquiry%20from%20Sathasivam%20B`}
                    style={{ textDecoration: 'none' }}
                  >
                    <button
                      className="contact-submit-btn"
                      style={{ height: '34px', fontSize: '12px', padding: '0 14px', minWidth: 'auto' }}
                    >
                      ✉️ Reply Email
                    </button>
                  </a>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete message from ${selectedMessage.name}?`)) {
                        deleteMessage(selectedMessage.id);
                        toast.info('Message deleted.');
                      }
                    }}
                    style={{
                      height: '34px',
                      padding: '0 12px',
                      borderRadius: '20px',
                      background: '#fee2e2',
                      color: '#dc2626',
                      border: 'none',
                      fontSize: '12px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>

              {/* Message Body */}
              <div style={{ minHeight: '160px', fontSize: '14.5px', lineHeight: '1.7', color: '#1f2937', whiteSpace: 'pre-wrap', background: '#f9fafb', padding: '18px', borderRadius: '12px', border: '1px solid #f3f4f6' }}>
                {selectedMessage.message}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MessagesInbox;
