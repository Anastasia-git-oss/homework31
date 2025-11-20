import './ListCard.css';

export default function ListCard({ item, className }) {

    return (
        <li className={className}>{item.name}</li>
    );
}