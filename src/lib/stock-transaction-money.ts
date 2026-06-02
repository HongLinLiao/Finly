import type { StockTransaction } from "@/types";

type CashAccountLike = {
  id: string;
  account_name?: string | null;
  currency: string;
};

type BrokerageAccountLike = {
  id: string;
  securities_cash_accounts: CashAccountLike[];
};

export function getStockTransactionCashAccount(
  accounts: BrokerageAccountLike[],
  transaction: StockTransaction
) {
  const account = accounts.find(item => item.id === transaction.account_id);

  return account?.securities_cash_accounts.find(item => item.id === transaction.cash_account_id);
}

export function getStockTransactionCostAmount(
  accounts: BrokerageAccountLike[],
  transaction: StockTransaction
) {
  const cashAccount = getStockTransactionCashAccount(accounts, transaction);

  if (
    transaction.cash_settlement_amount != null &&
    cashAccount?.currency === transaction.currency
  ) {
    return transaction.cash_settlement_amount;
  }

  return transaction.net_amount;
}

export function getStockTransactionDisplayMoney(
  accounts: BrokerageAccountLike[],
  transaction: StockTransaction
) {
  const cashAccount = getStockTransactionCashAccount(accounts, transaction);
  const hasCashSettlementAmount = transaction.cash_settlement_amount != null;
  const amount = transaction.cash_settlement_amount ?? transaction.net_amount;
  const currency = hasCashSettlementAmount ? cashAccount?.currency : transaction.currency;

  return {
    amount,
    currency: currency ?? transaction.currency,
  };
}
