import { useState } from 'react';
import { SiGmail, SiGithub } from 'react-icons/si';
import {
  IoLogoLinkedin,
  IoCopy,
  IoCheckmarkSharp,
  IoOpen,
} from 'react-icons/io5';
import { contactStyles } from './ContactStyle';
import type { ContactChannel } from './ContactData';

interface ChannelCardProps {
  channel: ContactChannel;
  copyLabel: string;
  copiedLabel: string;
  openLabel: string;
}

export function ContactChannelCard({
  channel,
  copyLabel,
  copiedLabel,
  openLabel,
}: ChannelCardProps) {
  const [copied, setCopied] = useState(false);

  const renderBrandLogo = (id: ContactChannel['id']) => {
    switch (id) {
      case 'email':
        return <SiGmail size={25} className="text-[#EA4335] shrink-0" />;
      case 'github':
        return (
          <SiGithub
            size={25}
            className="text-[#181717] dark:text-white shrink-0"
          />
        );
      case 'linkedin':
        return (
          <IoLogoLinkedin size={27} className="text-[#0A66C2] shrink-0" />
        );
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(channel.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Abaikan jika clipboard diblokir browser
    }
  };

  return (
    <div className={contactStyles.channelCard}>
      <div className={contactStyles.channelLeft}>
        {renderBrandLogo(channel.id)}

        <div className={contactStyles.channelMeta}>
          <span className={contactStyles.channelLabel}>{channel.label}</span>
          <a
            href={channel.href}
            target={channel.id === 'email' ? undefined : '_blank'}
            rel={channel.id === 'email' ? undefined : 'noreferrer'}
            className={`${contactStyles.channelValue} hover:text-[#2B59FF] transition-colors`}
          >
            {channel.value}
          </a>
        </div>
      </div>

      {channel.copyable ? (
        <button
          type="button"
          onClick={handleCopy}
          className={contactStyles.actionPill}
        >
          {copied ? <IoCheckmarkSharp size={14} /> : <IoCopy size={13} />}
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      ) : (
        <a
          href={channel.href}
          target="_blank"
          rel="noreferrer"
          className={contactStyles.actionPill}
        >
          <span>{openLabel}</span>
          <IoOpen size={13} />
        </a>
      )}
    </div>
  );
}