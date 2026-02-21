import { Shield, Database, Users, Coins } from "lucide-react";

const features = [
  {
    icon: Database,
    title: "Immutable Ledger",
    description: "Every issue and vote is recorded on the blockchain, creating a permanent, tamper-proof history of community needs."
  },
  {
    icon: Users,
    title: "DAO Governance",
    description: "Community members vote directly on issues using their digital wallets, ensuring decentralized decision making."
  },
  {
    icon: Coins,
    title: "Smart Treasury",
    description: "Funds are held in smart contracts and released automatically only when project milestones are verified."
  },
  {
    icon: Shield,
    title: "Verifiable Trust",
    description: "All financial flows are public. Residents can audit the treasury and transaction history in real-time."
  }
];

const BlockchainInfo = () => {
  return (
    <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 md:p-8">
      <div className="mb-8">
        <h3 className="font-display text-xl font-bold text-slate-900 tracking-tight">How Blockchain Powers Civic Pulse</h3>
        <p className="text-slate-500 mt-2 max-w-2xl">
          Our platform uses Web3 technology to ensure transparency, security, and community ownership of civic data.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="flex gap-5 items-start group">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
              <feature.icon className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-base mb-1">{feature.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlockchainInfo;