import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem, FormControlLabel, Checkbox } from "@mui/material";
import { RetroModal } from "../../../../components/RetroModal";

//DepositPopup component
const DepositPopup = ({ isOpen, onClose, onDeposit, cards }) => {
    const [amount, setAmount] = React.useState("");
    const [selectedCard, setSelectedCard] = React.useState(cards[0]?.id || "");

    const handleDeposit = () => {
        if (amount && selectedCard) {
        onDeposit({ amount, cardId: selectedCard });
        onClose();
        }
    };

    return (
        <RetroModal open={isOpen} onClose={onClose} onSave={handleDeposit} title="Add A Card">
            <DialogTitle>Deposit Funds</DialogTitle>
            <DialogContent>
                <TextField
                label="Amount"
                type="number"
                fullWidth
                className="retro-input"
                margin="normal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                />
                <TextField
                select
                label="Select Card"
                fullWidth
                className="retro-input"
                margin="normal"
                value={selectedCard}
                onChange={(e) => setSelectedCard(e.target.value)}
                >
                {cards.map((card) => (
                    <MenuItem key={card.id} value={card.id}>
                    {card.name} - {card.number}
                    </MenuItem>
                ))}
                </TextField>
            </DialogContent>
        </RetroModal>
    );
};

// WithdrawPopup Component 
const WithdrawPopup = ({ isOpen, onClose, onWithdraw, cards }) => {
    const [amount, setAmount] = React.useState("");
    const [selectedCard, setSelectedCard] = React.useState(cards[0]?.id || "");

    const handleWithdraw = () => {
        if (amount && selectedCard) {
        onWithdraw({ amount, cardId: selectedCard });
        onClose();
        }
    };

    return (
        <RetroModal open={isOpen} onClose={onClose} onSave={handleWithdraw} title="Withdraw Funds">
            <DialogTitle>Withdraw Funds</DialogTitle>
            <DialogContent>
                <TextField
                label="Amount"
                type="number"
                fullWidth
                className="retro-input"
                margin="normal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                />
                <TextField
                select
                label="Select Card"
                fullWidth
                className="retro-input"
                margin="normal"
                value={selectedCard}
                onChange={(e) => setSelectedCard(e.target.value)}
                >
                {cards.map((card) => (
                    <MenuItem key={card.id} value={card.id}>
                    {card.name} - {card.number}
                    </MenuItem>
                ))}
                </TextField>
            </DialogContent>
        </RetroModal>
    );
};

// CreatePaymentMethodPopup Component 
const CreatePaymentMethodPopup = ({ isOpen, onClose, onCreateCard }) => {
    const [cardName, setCardName] = React.useState("");
    const [cardNumber, setCardNumber] = React.useState("");
    const [expiryDate, setExpiryDate] = React.useState("");
    const [cvv, setCvv] = React.useState("");

    const handleCreateCard = () => {
        if (cardName && cardNumber && expiryDate && cvv) {
        onCreateCard({ cardName, cardNumber, expiryDate, cvv });
        onClose();
        }
    };

    return (
        <RetroModal open={isOpen} onClose={onClose} onSave={handleCreateCard} title="Add A Card">
            <DialogContent>
                <TextField
                label="Card Name"
                fullWidth
                margin="normal"
                value={cardName}
                className="retro-input"
                onChange={(e) => setCardName(e.target.value)}
                />
                <TextField
                label="Card Number"
                type="text"
                fullWidth
                margin="normal"
                className="retro-input"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                />
                <TextField
                label="Expiry Date"
                type="text"
                fullWidth
                margin="normal"
                className="retro-input"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                />
                <TextField
                label="CVV"
                type="password"
                fullWidth
                margin="normal"
                className="retro-input"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                />
            </DialogContent>
        </RetroModal>
    );
};

// AutoPaymentPopup Component (New Popup to enable/disable auto-payment for a specific card)
const AutoPaymentPopup = ({ isOpen, onClose, onToggleAutoPayment, cards }) => {
    const [selectedCard, setSelectedCard] = React.useState(cards[0]?.id || "");
    const [isAutoPaymentEnabled, setIsAutoPaymentEnabled] = React.useState(false);

    const handleToggleAutoPayment = () => {
        setIsAutoPaymentEnabled(!isAutoPaymentEnabled);
    };

    const handleSave = () => {
        onToggleAutoPayment({ cardId: selectedCard, isAutoPaymentEnabled });
        onClose();
    };

    return (
        <RetroModal open={isOpen} onClose={onClose} onSave={handleSave} title="Add A Card">
            <DialogTitle>Auto Payment Settings</DialogTitle>
            <DialogContent>
                <TextField
                select
                label="Select Card"
                fullWidth
                margin="normal"
                className="retro-input"
                value={selectedCard}
                onChange={(e) => setSelectedCard(e.target.value)}
                >
                {cards.map((card) => (
                    <MenuItem key={card.id} value={card.id}>
                    {card.name} - {card.number}
                    </MenuItem>
                ))}
                </TextField>
                <FormControlLabel
                control={
                    <Checkbox
                    checked={isAutoPaymentEnabled}
                    onChange={handleToggleAutoPayment}
                    color="primary"
                    />
                }
                label="Enable Auto Payment"
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="secondary">Cancel</Button>
                <Button onClick={handleSave} color="primary" disabled={!selectedCard}>
                Save Settings
                </Button>
            </DialogActions>
        </RetroModal>
    );
};

export { DepositPopup, WithdrawPopup, CreatePaymentMethodPopup, AutoPaymentPopup };