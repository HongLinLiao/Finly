import type { FundTransaction } from "@/types";

type CashAccountLike = {
  id: string;
  currency: string;
};

type BrokerageAccountLike = {
  id: string;
  securities_cash_accounts: CashAccountLike[];
};

export function getFundTransactionCashAccount(
  accounts: BrokerageAccountLike[],
  transaction: FundTransaction
) {
  const account = accounts.find(item => item.id === transaction.account_id);

  return account?.securities_cash_accounts.find(item => item.id === transaction.cash_account_id);
}

export function getFundTransactionCostAmount(
  accounts: BrokerageAccountLike[],
  transaction: FundTransaction
) {
  const cashAccount = getFundTransactionCashAccount(accounts, transaction);

  if (
    transaction.cash_settlement_amount != null &&
    cashAccount?.currency === transaction.currency
  ) {
    return transaction.cash_settlement_amount;
  }

  return transaction.net_amount;
}

export function getFundTransactionDisplayMoney(
  accounts: BrokerageAccountLike[],
  transaction: FundTransaction
) {
  const cashAccount = getFundTransactionCashAccount(accounts, transaction);
  const hasCashSettlementAmount = transaction.cash_settlement_amount != null;
  const amount = hasCashSettlementAmount
    ? transaction.cash_settlement_amount
    : transaction.net_amount;
  const currency = hasCashSettlementAmount ? cashAccount?.currency : transaction.currency;

  return {
    amount,
    currency: currency ?? transaction.currency,
  };
}
