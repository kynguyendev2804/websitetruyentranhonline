export function handleDate(target) {

    const diff = Math.floor(
        (new Date(Date.now()).getTime() - new Date(target).getTime()) / 1000,
    )
    // + 25200

    if (diff < 60) {
        if (diff == 1) {
            return `${diff} second`;
        }
        return `${diff} seconds`;
    }

    if (Math.floor(diff / 60) < 60) {
        if (Math.floor(diff / 60) == 1) {
            return `${Math.floor(diff / 60)} minute`;
        }
        return `${Math.floor(diff / 60)} minutes`;
    }

    if (Math.floor(diff / 60 / 60) < 24) {
        if (Math.floor(diff / 60 / 60) == 1) {
            return `${Math.floor(diff / 60 / 60)} hour`;
        }
        return `${Math.floor(diff / 60 / 60)} hours `;
    }

    if (Math.floor(diff / 60 / 60 / 24) < 31) {
        if (Math.floor(diff / 60 / 60 / 24) == 1) {
            return `${Math.floor(diff / 60 / 60 / 24)} day`;
        }
        return `${Math.floor(diff / 60 / 60 / 24)} days`;
    }

    if (Math.floor(diff / 60 / 60 / 24 / 31) < 12) {
        if (Math.floor(diff / 60 / 60 / 24 / 31) == 1) {
            return `${Math.floor(diff / 60 / 60 / 24 / 31)} month`;
        }
        return `${Math.floor(diff / 60 / 60 / 24 / 31)} months`;
    }

    return `${Math.floor(diff / 60 / 60 / 24 / 31 / 12)} years`;
}
export const handleNumber = (num) => {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + "M";
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + "K";
    }
    return num;
}

export const formatTime = (time) => {
    const date = new Date(time);
    const options = { month: 'long', day: 'numeric', year: 'numeric' };
    const formattedDate = date.toLocaleDateString('en-US', options);
    return formattedDate

}