// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CivicPulseDAO {
    struct Issue {
        uint256 id;
        address creator;
        string title;
        string description;
        uint256 executeAmountEth;
        uint256 votesFor;
        uint256 votesAgainst;
        bool executed;
        bool active;
    }

    uint256 public issueCount;
    mapping(uint256 => Issue) public issues;
    mapping(uint256 => mapping(address => bool)) public hasVoted;

    event IssueCreated(uint256 id, address indexed creator, string title, uint256 executeAmountEth);
    event Voted(uint256 indexed issueId, address indexed voter, bool support, uint256 currentVotesFor);
    event IssueExecuted(uint256 indexed issueId);

    function createIssue(string memory _title, string memory _description, uint256 _executeAmountEth) external returns (uint256) {
        issueCount++;
        issues[issueCount] = Issue({
            id: issueCount,
            creator: msg.sender,
            title: _title,
            description: _description,
            executeAmountEth: _executeAmountEth,
            votesFor: 0,
            votesAgainst: 0,
            executed: false,
            active: true
        });

        emit IssueCreated(issueCount, msg.sender, _title, _executeAmountEth);
        return issueCount;
    }

    function vote(uint256 _issueId, bool _support) external {
        require(_issueId > 0 && _issueId <= issueCount, "Invalid issue ID");
        require(issues[_issueId].active, "Issue is not active");
        require(!hasVoted[_issueId][msg.sender], "Already voted");

        hasVoted[_issueId][msg.sender] = true;

        if (_support) {
            issues[_issueId].votesFor++;
        } else {
            issues[_issueId].votesAgainst++;
        }

        emit Voted(_issueId, msg.sender, _support, issues[_issueId].votesFor);
    }

    function executeIssue(uint256 _issueId) external {
        require(_issueId > 0 && _issueId <= issueCount, "Invalid issue ID");
        require(issues[_issueId].active, "Issue is not active");
        require(!issues[_issueId].executed, "Issue is already executed");
        
        // Simulating approval condition: For > Against (in reality it would require a quorum)
        require(issues[_issueId].votesFor > issues[_issueId].votesAgainst, "Issue rejected by DAO voters");

        issues[_issueId].executed = true;
        issues[_issueId].active = false;

        // In a full implementation, this might transfer real ETH/Tokens
        emit IssueExecuted(_issueId);
    }

    function getIssue(uint256 _issueId) external view returns (Issue memory) {
        return issues[_issueId];
    }
}
