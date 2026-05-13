import math

# -----------------------------
# BASIC FUNCTIONS
# -----------------------------

def steel_weight(dia, length):
    return (dia ** 2 / 162) * length


def lap_length(dia):
    return 50 * dia / 1000  # in meters


def development_length(dia):
    return 50 * dia / 1000  # simplified


# -----------------------------
# SLAB BBS (IMPROVED)
# -----------------------------

def slab_bbs():
    print("\n--- SLAB BBS ---")

    L = float(input("Length (m): "))
    B = float(input("Width (m): "))
    cover = float(input("Cover (m): "))

    main_dia = float(input("Main bar dia (mm): "))
    main_spacing = float(input("Main spacing (m): "))

    dist_dia = float(input("Dist bar dia (mm): "))
    dist_spacing = float(input("Dist spacing (m): "))

    # Effective dimensions
    eff_L = L - 2 * cover
    eff_B = B - 2 * cover

    # Number of bars
    main_bars = math.floor(B / main_spacing) + 1
    dist_bars = math.floor(L / dist_spacing) + 1

    # Add lap + development
    lap = lap_length(main_dia)
    ld = development_length(main_dia)

    main_length = eff_L + lap + ld
    dist_length = eff_B + lap_length(dist_dia)

    total_main = main_bars * main_length
    total_dist = dist_bars * dist_length

    weight = steel_weight(main_dia, total_main) + steel_weight(dist_dia, total_dist)

    print(f"Total Steel in Slab: {weight:.2f} kg")
    return weight


# -----------------------------
# BEAM BBS (ADVANCED)
# -----------------------------

def beam_bbs():
    print("\n--- BEAM BBS ---")

    L = float(input("Beam Length (m): "))
    B = float(input("Width (m): "))
    D = float(input("Depth (m): "))
    cover = float(input("Cover (m): "))

    main_dia = float(input("Main bar dia (mm): "))
    no_top = int(input("No. of top bars: "))
    no_bottom = int(input("No. of bottom bars: "))

    stirrup_dia = float(input("Stirrup dia (mm): "))
    stirrup_spacing = float(input("Stirrup spacing (m): "))

    beam_type = input("Beam type (normal/cantilever): ")

    # Length adjustment
    lap = lap_length(main_dia)
    ld = development_length(main_dia)

    if beam_type == "cantilever":
        main_length = L + ld + lap
    else:
        main_length = L + 2 * ld + lap

    total_main = (no_top + no_bottom) * main_length
    main_weight = steel_weight(main_dia, total_main)

    # Stirrups
    no_stirrups = math.floor(L / stirrup_spacing) + 1

    stirrup_len = 2 * (B + D) + 2 * (10 * stirrup_dia / 1000)

    total_stirrup_len = no_stirrups * stirrup_len
    stirrup_weight = steel_weight(stirrup_dia, total_stirrup_len)

    total = main_weight + stirrup_weight

    print(f"Beam Steel: {total:.2f} kg")
    return total


# -----------------------------
# COLUMN BBS (CONFIGURABLE)
# -----------------------------

def column_bbs():
    print("\n--- COLUMN BBS ---")

    H = float(input("Height (m): "))
    B = float(input("Width (m): "))
    D = float(input("Depth (m): "))
    cover = float(input("Cover (m): "))

    main_dia = float(input("Main bar dia (mm): "))
    no_bars = int(input("Number of vertical bars: "))

    tie_dia = float(input("Tie dia (mm): "))
    tie_spacing = float(input("Tie spacing (m): "))

    lap = lap_length(main_dia)

    main_length = H + lap
    total_main = no_bars * main_length

    main_weight = steel_weight(main_dia, total_main)

    # Ties
    no_ties = math.floor(H / tie_spacing) + 1

    tie_len = 2 * (B + D) + 2 * (10 * tie_dia / 1000)

    total_tie_len = no_ties * tie_len
    tie_weight = steel_weight(tie_dia, total_tie_len)

    total = main_weight + tie_weight

    print(f"Column Steel: {total:.2f} kg")
    return total


# -----------------------------
# FOOTING BBS (IMPROVED)
# -----------------------------

def footing_bbs():
    print("\n--- FOOTING BBS ---")

    L = float(input("Length (m): "))
    B = float(input("Width (m): "))
    cover = float(input("Cover (m): "))

    dia = float(input("Bar dia (mm): "))
    spacing = float(input("Spacing (m): "))

    eff_L = L - 2 * cover
    eff_B = B - 2 * cover

    bars_x = math.floor(B / spacing) + 1
    bars_y = math.floor(L / spacing) + 1

    lap = lap_length(dia)

    total_len = (bars_x * (eff_L + lap)) + (bars_y * (eff_B + lap))

    weight = steel_weight(dia, total_len)

    print(f"Footing Steel: {weight:.2f} kg")
    return weight


# -----------------------------
# MAIN MENU
# -----------------------------

def main():
    total = 0

    while True:
        print("\n1. Slab\n2. Beam\n3. Column\n4. Footing\n5. Exit")
        choice = input("Select element: ")

        if choice == "1":
            total += slab_bbs()
        elif choice == "2":
            total += beam_bbs()
        elif choice == "3":
            total += column_bbs()
        elif choice == "4":
            total += footing_bbs()
        elif choice == "5":
            break

    print(f"\nTOTAL STEEL: {total:.2f} kg")


if __name__ == "__main__":
    main()