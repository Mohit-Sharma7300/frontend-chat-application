type AccountBoxProps = {
  onBack: () => void;
  onOpenSecurity: () => void;
  onOpenPassKeys: () => void;
  onOpenEmialAddress: () => void;
  onOpenTwoStepVerification: () => void;
  onOpenChangeNumber: () => void;
  onOpenRequestAccountInfo: () => void;
  onOpenAddAccount: () => void;
  onOpenDeleteAccount: () => void;
};

const AccountBox: React.FC<AccountBoxProps> = ({ onBack, onOpenSecurity, onOpenPassKeys, onOpenEmialAddress, onOpenTwoStepVerification,
  onOpenChangeNumber, onOpenRequestAccountInfo, onOpenAddAccount, onOpenDeleteAccount }) => (
  <div className="account-box animate-slide">
    <div className="account-header">
      <button className="back-btn" onClick={onBack}>
        <i className="ri-arrow-left-line"></i>
      </button>
      <h3>👤 Account</h3>
    </div>

    <ul className="account-options">
      <li onClick={onOpenSecurity}><i>🛡️</i> Security Notifications</li>
      <li onClick={onOpenPassKeys}><i>🔑</i> Passkeys</li>
      <li onClick={onOpenEmialAddress}><i>📧</i> Email Address</li>
      <li onClick={onOpenTwoStepVerification}><i>🧩</i> Two-Step Verification</li>
      <li onClick={() => onOpenChangeNumber()}><i>📱</i> Change Number</li>
      <li onClick={() => onOpenRequestAccountInfo()}><i>📄</i> Request Account Info</li>
      <li onClick={() => onOpenAddAccount()}><i>➕</i> Add Account</li>
      <li onClick={() => onOpenDeleteAccount()} className="danger"><i>🗑️</i> Delete Account</li>
    </ul>
  </div>
);

export default AccountBox;
