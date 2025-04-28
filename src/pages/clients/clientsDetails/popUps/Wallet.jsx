import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem, FormControlLabel, Checkbox } from "@mui/material";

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
        <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Deposit Funds</DialogTitle>
            <DialogContent>
                <TextField
                label="Amount"
                type="number"
                fullWidth
                margin="normal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                />
                <TextField
                select
                label="Select Card"
                fullWidth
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
            <DialogActions>
                <Button onClick={onClose} color="secondary">Cancel</Button>
                <Button onClick={handleDeposit} color="primary" disabled={!amount || !selectedCard}>
                Deposit
                </Button>
            </DialogActions>
        </Dialog>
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
        <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Withdraw Funds</DialogTitle>
            <DialogContent>
                <TextField
                label="Amount"
                type="number"
                fullWidth
                margin="normal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                />
                <TextField
                select
                label="Select Card"
                fullWidth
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
            <DialogActions>
                <Button onClick={onClose} color="secondary">Cancel</Button>
                <Button onClick={handleWithdraw} color="primary" disabled={!amount || !selectedCard}>
                Withdraw
                </Button>
            </DialogActions>
        </Dialog>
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
        <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Create Payment Method</DialogTitle>
            <DialogContent>
                <TextField
                label="Card Name"
                fullWidth
                margin="normal"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                />
                <TextField
                label="Card Number"
                type="text"
                fullWidth
                margin="normal"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                />
                <TextField
                label="Expiry Date"
                type="text"
                fullWidth
                margin="normal"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                />
                <TextField
                label="CVV"
                type="password"
                fullWidth
                margin="normal"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="secondary">Cancel</Button>
                <Button onClick={handleCreateCard} color="primary" disabled={!cardName || !cardNumber || !expiryDate || !cvv}>
                Create Card
                </Button>
            </DialogActions>
        </Dialog>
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
        <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Auto Payment Settings</DialogTitle>
            <DialogContent>
                <TextField
                select
                label="Select Card"
                fullWidth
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
        </Dialog>
    );
};

export { DepositPopup, WithdrawPopup, CreatePaymentMethodPopup, AutoPaymentPopup };